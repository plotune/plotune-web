#!/usr/bin/env bash
# Installs the latest Plotune Desk for Linux: curl -fsSL https://plotune.net/install.sh | bash
# The version, file and SHA-256 come from the Plotune version endpoint (GET https://api.plotune.net/v1/desk/latest/linux),
# the same source as the download page. The download is checked against that SHA-256 before anything is installed.
set -euo pipefail

API="${PLOTUNE_API:-https://api.plotune.net}"

echo "Plotune installer starting"

# -------- DEP CHECK --------
for tool in curl sha256sum; do
    command -v "$tool" >/dev/null || { echo "$tool is required"; exit 1; }
done
if [[ "$(uname -m)" != "x86_64" ]]; then
    echo "Plotune for Linux is built for x86_64 only (this machine: $(uname -m))"
    exit 1
fi

# -------- GET LATEST VERSION --------
# The answer is one flat JSON object; read a field without needing jq.
field() { printf '%s' "$LATEST_JSON" | tr -d '\n' | sed -n "s/.*\"$1\":[[:space:]]*\"\{0,1\}\([^\",}]*\)\"\{0,1\}.*/\1/p" | head -n1; }

if ! LATEST_JSON="$(curl -fsSL "$API/v1/desk/latest/linux")"; then
    echo "Could not read the latest version from $API (see https://www.plotune.net/download)"
    exit 1
fi

VERSION="$(field version)"
FILE_NAME="$(field file_name)"
SHA256="$(field sha256)"
URL="$(field download_url)"

if [[ -z "$VERSION" || ! "$FILE_NAME" =~ ^[A-Za-z0-9._-]+$ || ! "$SHA256" =~ ^[a-f0-9]{64}$ || "$URL" != https://* ]]; then
    echo "Unexpected answer from $API/v1/desk/latest/linux"
    exit 1
fi

echo "Latest version: $VERSION"

# -------- CHECK INSTALLED VERSION --------
INSTALLED_VERSION="none"

if command -v dpkg-query >/dev/null 2>&1; then
    INSTALLED_VERSION="$(dpkg-query -W -f='${Version}' plotune 2>/dev/null || echo none)"
fi

if [[ "$INSTALLED_VERSION" != "none" ]]; then
    echo "Installed version: $INSTALLED_VERSION"

    if command -v dpkg >/dev/null 2>&1; then
        if dpkg --compare-versions "$INSTALLED_VERSION" ge "$VERSION"; then
            echo "Plotune is already up to date"
            exit 0
        fi
    fi
fi

# -------- DOWNLOAD AND VERIFY --------
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

curl -fL "$URL" -o "$TMP_DIR/$FILE_NAME"
echo "$SHA256  $TMP_DIR/$FILE_NAME" | sha256sum -c --status - || { echo "SHA-256 mismatch for $FILE_NAME; nothing was installed"; exit 1; }
echo "SHA-256 verified"

# -------- INSTALL --------
case "$FILE_NAME" in
    *.deb)
        command -v dpkg >/dev/null || { echo "$FILE_NAME is a Debian package; use Snap or AUR on this system (https://www.plotune.net/download)"; exit 1; }
        echo "Installing via deb package"
        sudo dpkg -i "$TMP_DIR/$FILE_NAME" || sudo apt-get -f install -y
        ;;
    *.AppImage|*.appimage)
        echo "Installing the AppImage"
        sudo install -m755 "$TMP_DIR/$FILE_NAME" /usr/local/bin/plotune
        ;;
    *.tar.gz|*.tgz)
        echo "Installing via tar archive"
        tar -xzf "$TMP_DIR/$FILE_NAME" -C "$TMP_DIR"
        BIN="$(find "$TMP_DIR" -mindepth 1 -maxdepth 3 -type f -name plotune -perm -u+x | head -n1)"
        [[ -n "$BIN" ]] || { echo "No plotune executable in $FILE_NAME"; exit 1; }
        sudo install -m755 "$BIN" /usr/local/bin/plotune
        ;;
    *)
        echo "No installer for $FILE_NAME; download it from https://www.plotune.net/download"
        exit 1
        ;;
esac

hash -r 2>/dev/null || true
echo "Plotune $VERSION installed successfully"
