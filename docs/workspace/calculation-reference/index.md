# Calculation language and functions

The language basics, every helper function and the math library, with arguments, results and an example each.

[Workspace documentation](https://www.plotune.net/docs/workspace)

All workspace pages

Calculations

## The language in brief

 

Calculation code is a small part of the Lua language. It is enough for formulas, conditions and filters, and nothing more. You do not need to know Lua to use it.

 

The code runs once for every sample (see  Rate  in [Calculations](https://www.plotune.net/docs/workspace/calculations)). On each run, every input holds its value at that moment, and the lines run from top to bottom.

 

### Lines

 

```
-- A comment starts with two dashes
Power = PackVoltage * PackCurrent / 1000      -- an output called Power
local speed_ms = VehicleSpeed / 3.6           -- a temporary value, not an output
Accel = derivative(speed_ms)                  -- an output that uses it
```

 

- `Name = expression` makes an output called `Name`. It appears in the Outputs table and in the Variables drawer.
 
- `local name = expression` makes a temporary value. It is not an output.
 
- One assignment per line. Blank lines are fine. A `;` can end a line.
 
- A line can use the inputs, the temporary values and the outputs assigned on earlier lines.
 
- Names are made of letters, digits and `_`, and do not start with a digit. Upper and lower case are different: `Power` and `power` are two names.
 
- Inputs cannot be changed. Assigning to an input is an error.

 

### Numbers and operators

 

| Operator | Meaning | Example |
| --- | --- | --- |
| + - * / | Add, subtract, multiply, divide | PackVoltage * PackCurrent / 1000 |
| ^ | Power | Speed ^ 2 |
| // | Division rounded down | Odometer // 1000 |
| % | Remainder | Counter % 16 |
| == ~= | Equal, not equal | Gear ~= 0 |
| < > <= >= | Comparison | Temp >= 90 |
| and or not | Logic | Brake == 1 and Speed > 0 |
| & \| ~ << >> | Bitwise and, or, xor, shift (whole numbers only) | Status & 0x0F |

 

Numbers are written as `12`, `0.5`, `1e-3` or in hex as `0x1F`. Use brackets to group: `(a + b) / 2`. Note that "not equal" is `~=`, not `!=`.

 

### true, false and gaps

 

- A comparison gives `true` or `false`. An output that is `true` is plotted as  1 , `false` as  0 .
 
- Helpers also count `true` as 1 and `false` as 0 (except `min` and `max`, which need numbers). In arithmetic, `true` and `false` are an error: write `Speed > 100 and 1 or 0` to get a number.
 
- `nil` means "no value". An output that is `nil`, or not a number (for example `0/0`), is a  gap  at that sample: nothing is drawn there.
 
- An input has a gap where its source has no value.

 

### Choosing between values

 

```
if CoolantTemp > 105 then
  Fan = 2
elseif CoolantTemp > 95 then
  Fan = 1
else
  Fan = 0
end
```

 

Set the output in every branch. For a simple choice, `and` and `or` fit on one line:

 

```
Limit = Mode == 1 and 120 or 80      -- 120 when Mode is 1, else 80
```

 

### Time

 

Calculations see values, not the time itself: there is no `t`. The helpers that need time (`integrate`, `derivative`, `lowpass`, `average`, `delay`, `timer`) know the time of each sample, in seconds.

 

### What is not allowed

 

Each refused line is named in the problems line, in plain words:

 

| Not allowed | Message |
| --- | --- |
| Functions | Functions are not allowed |
| Loops (for, while, repeat) | Loops are not allowed |
| Text in quotes | Text is not allowed |
| Joining with .. | .. is not allowed |
| Lists { … }, except in lookup | A list { } is only for lookup |
| The length operator # | # is not allowed |
| Calling something that is not a helper | name is not a helper |
| Changing an input | name is an input; it cannot be changed |
| Two assignments on one line | One assignment per line |
| Names that start with __ | Names cannot start with __ |
| Using a name before it has a value | name has no value |

 

A calculation can have up to 180 names, and up to 200 calls to the helpers that keep state.

 

## Helpers that keep state

 

These helpers remember something from one sample to the next. Each call keeps its own memory, so two `integrate(...)` calls in the same code never share a sum. You never write state code yourself.

 

| Helper | Arguments | Returns | Example | Notes |
| --- | --- | --- | --- | --- |
| integrate(x) | x: value | Running sum of x over time (x × seconds) | Energy = integrate(PackVoltage * PackCurrent / 1000) / 3600 gives kWh from kW | Trapezoid rule. A gap keeps the sum and starts the time step again after it. |
| derivative(x) | x: value | Change of x per second | Accel = derivative(VehicleSpeed / 3.6) gives m/s² | 0 at the first sample, a gap where x has a gap. |
| lowpass(x, hz) | x: value; hz: cut-off in Hz, above 0 | x smoothed by a first-order low-pass filter | Smooth = lowpass(PackCurrent, 0.5) | Starts at the first value. In a gap it holds the last result. Error when hz is not above 0. |
| average(x, s) | x: value; s: seconds, 0 or more | Mean of x over the last s seconds | Avg10 = average(VehicleSpeed, 10) | Gaps are left out. A gap when there is no value in the window. |
| prev(x) | x: value | The value of x at the previous sample | Step = MotorSpeed - prev(MotorSpeed) | A gap at the first sample. |
| delay(x, s) | x: value; s: seconds, 0 or more | The value x had s seconds ago | Lag = delay(PedalPos, 0.2) | A gap until s seconds have passed. |
| hold(x, cond) | x: value; cond: condition | x while cond is on; otherwise the last value held | SpeedAtBrake = hold(VehicleSpeed, Brake == 0) keeps the speed from when the brake was pressed | A gap until cond has been on once. |
| changed(x) | x: value | true at a sample where x differs from the previous sample | GearShift = changed(Gear) | false at the first sample. |
| timer(cond) | cond: condition | Seconds cond has been on without a break; 0 while it is off | Hot = timer(CoolantTemp > 105) | Starts from 0 each time cond turns on. |
| latch(cond, reset) | cond: condition; reset: condition, optional | true from the first sample where cond is on, until reset is on | Tripped = latch(CellTemp > 60, Ignition == 0) stays true after one over-temperature, until the ignition goes off | false at the start. Without reset it stays true. When cond and reset are on at the same sample, reset wins. A gap changes nothing. |

 

A condition `cond` is  on  when it is not `nil`, `false`, 0 or a gap.

 

## Helpers without state

 

| Helper | Arguments | Returns | Example | Notes |
| --- | --- | --- | --- | --- |
| clamp(x, lo, hi) | x: value; lo, hi: limits | x limited to the range lo to hi | Derate = clamp(1 - (CellTemp - 45) / 15, 0, 1) | A gap stays a gap. |
| bit(x, n) | x: whole number; n: bit number, 0 to 63 | Bit n of x, as 0 or 1 | Ready = bit(StatusWord, 3) | x and n are rounded down first. 0 when n is outside 0 to 63. |
| lookup(x, xs, ys) | x: value; xs, ys: lists { … } of the same length, xs rising | ys at x, interpolated in a straight line | Gain = lookup(Speed, {0, 50, 100}, {1.0, 0.8, 0.5}) | Below the first or above the last point, the end value. Error when the lists are missing or differ in length. |
| abs(x) | x: value | x without its sign | Error = abs(Target - Actual) |  |
| min(a, b, …) | one or more numbers | The smallest | Low = min(Cell1, Cell2, Cell3) | Numbers only; true and false are an error. |
| max(a, b, …) | one or more numbers | The largest | High = max(Cell1, Cell2, Cell3) | Numbers only; true and false are an error. |
| round(x, digits) | x: value; digits: optional, 0 when left out | x rounded to that many decimals | Shown = round(PackVoltage, 1) | Halves round away from zero: round(2.5) is 3, round(-2.5) is −3. Negative digits round to tens, hundreds and so on. |
| sqrt(x) | x: 0 or more | The square root | Rms = sqrt(average(Current ^ 2, 1)) | A negative x gives a gap. |

 

In all helpers except `min` and `max`, `true` counts as 1 and `false` as 0, and `nil` is a gap.

 

## The Lua math library

 

These are used with `math.` in front, for example `math.floor(x)`.

 

| Name | Arguments | Returns | Example |
| --- | --- | --- | --- |
| math.abs(x) | x | x without its sign | math.abs(-3) is 3 |
| math.acos(x) | x, from −1 to 1 | Arc cosine, in radians | math.acos(0) is π/2 |
| math.asin(x) | x, from −1 to 1 | Arc sine, in radians | math.asin(1) is π/2 |
| math.atan(y, x) | y; x optional | Arc tangent of y/x, in radians, in the right quadrant | Heading = math.atan(VelN, VelE) |
| math.ceil(x) | x | x rounded up | math.ceil(2.1) is 3 |
| math.cos(x) | x in radians | Cosine | math.cos(math.pi) is −1 |
| math.exp(x) | x | e to the power x | math.exp(1) is 2.718… |
| math.floor(x) | x | x rounded down | math.floor(2.9) is 2 |
| math.fmod(x, y) | x, y | Remainder of x / y, with the sign of x | math.fmod(-7, 3) is −1 |
| math.huge | none | Infinity | Limit = math.huge |
| math.log(x, base) | x; base optional, e when left out | Logarithm | math.log(100, 10) is 2 |
| math.max(a, b, …) | numbers | The largest | math.max(1, 5, 3) is 5 |
| math.min(a, b, …) | numbers | The smallest | math.min(1, 5, 3) is 1 |
| math.pi | none | π, 3.14159… | Rad = Deg * math.pi / 180 |
| math.sin(x) | x in radians | Sine | math.sin(math.pi / 2) is 1 |
| math.sqrt(x) | x | Square root | math.sqrt(16) is 4 |
| math.tan(x) | x in radians | Tangent | math.tan(0) is 0 |

 

No other `math.` names are allowed.

 

## Examples

 

```
-- Electrical power and energy of a battery pack
Power  = PackVoltage * PackCurrent / 1000          -- kW
Energy = integrate(Power) / 3600                   -- kWh

-- Mechanical power and efficiency of a motor
local mech = MotorTorque * MotorSpeed / 9549       -- kW
Efficiency = clamp(mech / max(Power, 1) * 100, 0, 100)

-- Time spent hot, and a warning flag
HotTime = timer(InverterTemp > 80)
Warn    = HotTime > 5                              -- 1 after five seconds above 80
```

Source: https://www.plotune.net/docs/workspace/calculation-reference
