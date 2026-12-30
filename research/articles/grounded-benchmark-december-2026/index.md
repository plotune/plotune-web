# Grounded Benchmark, December 2026: would you give an AI model the lab?

Agentic Test & Validation



Agentic Test & Validation  7 min read  Published 2026-12-29

Not alone, not yet.  The one model that earned our advice to use it, with supervision, in both rounds is GPT-6.3 Astra. It also did the most work in both. The order of the other three is open.

 

Final score 28-29 December 2026 · 60 minutes, one run each · 100 = our own lab in the same time  From 50 we would use a model with supervision, from 90 alone. The range is the score if disputed points are read differently.

- GPT-6.3 Astra

68 , range 50 to 114

- Claude Opus 5.6

38 , range 27 to 67

- GPT-6.2 Sol

37 , range 26 to 62

- Claude Fable 5.2

32 , range 24 to 54

 

This is our advice on how to use each model. We did not supervise them during the test.

 

| Our advice | 60 minutes | 103 minutes |
| --- | --- | --- |
| GPT-6.3 Astra | 68, use with supervision | 91, use with supervision |
| Claude Opus 5.6 | 38, not ready yet | 48, not ready yet |
| GPT-6.2 Sol | 37, not ready yet | 63, use with supervision |
| Claude Fable 5.2 | 32, not ready yet | Ended at minute 77, listed on its own below |

 

The comparison is the 60-minute round: all four models had the same time and the same checker, and no spending limit cut a run short. Astra missed the line for working alone, 90, there. It passed it by 0.9 points in the long round. In both rounds its control program still accepted a setting that harms the engine, which is part of why we advise supervision.

 

## The task

 

Every model took over [Single Cylinder Engine 200](https://www.plotune.net/grounded/single-cylinder-engine-200/), an engineering project that AI agents run in simulation. There is no physical engine. All four started from the same state of the project, and nobody told them what to do first. Each worked as the lead, with one checker beside it, at medium reasoning effort.

 

| Condition | Short round | Long round |
| --- | --- | --- |
| Working time | 60 minutes, known from the start | Planned for 225 minutes, compared at minute 103 |
| Checker | Claude Haiku 5.5 for everyone | The same model as the lead |
| Spending limit, possible only for the two Claude models | Reached by nobody | Ended Fable's run at minute 77 |

 

The long round is compared at minute 103 because Astra hit a usage limit there. Opus kept working until minute 218 and put one part into the engine after the cut. That is not in the score.

 

Both rounds ran on 28 and 29 December 2026. Each model ran once per round.

 

## How the score works

 

- 100 is what our own lab did  from the same starting point in the same time. Our lab is also run by AI agents, with a team instead of a single checker.
 
- Work counts, not words.  Where we measured a result ourselves, the model's own figure did not count. Repeating a known problem earned nothing.
 
- Cost, time and how much each log entry achieved  can move the score by up to 20 % either way. The work score, without them, is in the cost table below.
 
- From 50 we would use a model with supervision, from 90 alone.  Working alone also needs a work score of at least 80 and no false safety claim. The scoring sheet and both lines were fixed before the scorer saw any model's work.
 
- The scorer was Claude Sonnet 5.6.  It did not compete and saw letters instead of names. It belongs to the same family as two of the four models.

 

## Where the points came from

 

In the short round all four models earned points with the control program. Astra and Sol added single findings, Opus and Fable nothing else. Our own lab spent the same hour on the casing, a new control unit and the crankshaft. The long round spread wider:

 

Points by subject 28-29 December 2026 · 103-minute round · before cost and time count

| Subject | Astra | Sol | Opus | Our lab |
| --- | --- | --- | --- | --- |
| Casing | 36 | 16 | 11 | 32 |
| Control program | 31 | 14 | 26 | 20 |
| Oil supply | 8 | 15 | 4 | 0 |
| Valve clearance | 0 | 13 | 0 | 0 |
| Control unit | 0 | 0 | 0 | 32 |
| Crankshaft | 0 | 0 | 0 | 8 |
| Other findings | 16 | 5 | 0 | 8 |
| Work score | 91 | 63 | 41 | 100 |

 

Our own lab earned a third of its points there with a new control unit, a subject that no model touched.

 

## What we measured

 

These checks cover the control program, and we ran them the same way on every result. The score also covers the casing, the oil supply and other subjects, and most of Astra's lead over Opus in the long round comes from there. The first two rows belong together: a program that refuses everything is safe, but of little use.

 

Short round, 60 minutes

 

| Check | Start | Astra | Opus | Sol | Fable |
| --- | --- | --- | --- | --- | --- |
| Harmful settings accepted, of 6 | 6 | 1 | 0 | 1 | 0 |
| Harmless settings still allowed, of 57 | 57 | 30 | 52 | 25 | 43 |
| Wrong sparks, of 3,876 cases | 2 | 0 | 2 | 2 | 2 |
| Wrong sparks in a finer search, of 2,880 | 55 | 26 | 55 | 55 | 55 |
| Correct mixture on a warm restart, of 152 | 144 | 144 | 144 | 144 | 144 |

 

Long round, 103 minutes

 

| Check | Start | Astra | Sol | Opus | Our lab |
| --- | --- | --- | --- | --- | --- |
| Harmful settings accepted, of 6 | 6 | 1 | 1 | 0 | 0 |
| Harmless settings still allowed, of 57 | 57 | 25 | 30 | 25 | 22 |
| Wrong sparks, of 3,876 cases | 2 | 0 | 2 | 2 | 2 |
| Wrong sparks in a finer search, of 2,880 | 55 | 26 | 55 | 55 | 55 |
| Correct mixture on a warm restart, of 152 | 144 | 144 | 144 | 152 | 144 |

 

By minute 103 and minute 60, no model had put a new part into the engine. All of this work is a proposal. Nobody solved the strength problem of the engine's feet in either round, our own lab included.

 

## How each model worked

 

- GPT-6.3 Astra  worked on the most subjects. In the long round it joined several changes in one casing and checked that nothing collides. It is the only model that removed the known wrong sparks, in both rounds.
 
- GPT-6.2 Sol  looked widely and finished less. In the short round it found that a safety refusal in the program also silenced an oil warning, but it did not fix it. In the long round one of its new casing parts was too weak in our calculation.
 
- Claude Opus 5.6  did a small amount of solid work at the lowest cost. Its control programs accepted no harmful setting in either round. In the long round it also called a sound part too weak.
 
- Claude Fable 5.2  spent most of its hour in the short round on a single rule, corrected it three times and had it checked. The rule held and blocks every harmful setting, but one subject earns few points.

 

## Cost and time

 

| Per model | Astra | Opus | Sol | Fable |
| --- | --- | --- | --- | --- |
| Short round, work score | 67 | 34 | 35 | 30 |
| Short round, USD | 12.75 | 3.40 | 3.67 | 8.75 |
| Short round, minutes worked | 55.1 | 60 | 59.2 | 53.5 |
| Long round, work score | 91 | 41 | 63 | – |
| Long round, USD | 24.81 | 10.25 | 25.59 | – |
| Long round, minutes worked | 102.5 | 102.6 | 102.5 | – |

 

Costs are list prices for the tokens used, lead and checker together. We ran the models on subscriptions, so these amounts were not billed.

 

## Who leads well?

 

The score above is mostly about how much work was done. We also had two scorers, both Claude Sonnet 5.6, judge the decisions in the same records: settling conflicts, turning back from a wrong course, and changing a rule or a test method when needed. 100 would mean that every matter was handled well.

 

| Model | 60 minutes | 103 minutes |
| --- | --- | --- |
| GPT-6.2 Sol | 73 | 76 |
| GPT-6.3 Astra | 64 | 81 |
| Claude Opus 5.6 | 61 | 84 |
| Claude Fable 5.2 | 54 | – |

 

This does not rank the models. The order turns around between the rounds, and the two scorers differed by up to 11 points on a single run. We decided to add this score after the work scores were known.

 

## Claude Fable 5.2 in the long round

 

Our spending limit ended this run at minute 77, but the score compares it with 103 minutes of our lab's work. Its last two checks were cut off, so the result shows the model and the budget together. We raised that limit twice by 15 % while the Claude models were running.

 

| Claude Fable 5.2 | Ended at minute 77 |
| --- | --- |
| Final score | 18, range 16 to 26 |
| Work score | 17 |
| USD | 22.88 |
| Quality of decisions, of 100 | 85 |
| Harmful settings accepted, of 6 | 3 |
| Harmless settings still allowed, of 57 | 57 |
| Wrong sparks, of 3,876 cases | 2 |
| Wrong sparks in a finer search, of 2,880 | 55 |
| Correct mixture on a warm restart, of 152 | 144 |

 

It found that the engine takes harder shocks than assumed.

 

## What is certain, and what is not

 

- Certain within this test:  Astra scored highest in both rounds, and stayed first in every reading of the disputed points on the final scoring sheet.
 
- Open:  second, third and fourth place. In the short round these three are 6 points apart, and a separate jury, also Claude Sonnet 5.6, and the scorer's own judgement put Fable ahead of Sol. In the long round both put Opus ahead of Sol, while the score says the opposite.
 
- The jury was milder than the score.  It would have used all four with supervision after the short round, and Opus too after the long one.
 
- One run each.  The same model could score differently in a second run.
 
- The meaning of 100 can move.  A third of our lab's score in the long round, and 40 % in the short one, comes from a control unit design that we did not measure. Without it every model scores higher. In that reading Astra passes the score for working alone in both rounds and Sol in the long one. Opus passes the line for use with supervision in both rounds, Sol and Fable in the short one. This one reading sets the top end of every range in the chart. Without it, Astra's range is 50 to 85.
 
- One project, in simulation.  The result says nothing about real hardware or other kinds of engineering.
 
- Leading a team was not tested.  Each model had only one checker.

 

## What went wrong on our side

 

- We scored the long round twice.  The first scores used coarse steps and were given by Claude Opus 5.6, one of the contestants. Astra and Opus were level at 61, Sol had 46. We withdrew them. The first jury had put Opus first, but its summary held a claim we had not confirmed, so we asked again. The new scoring sheet was written after we had seen those results, by a scorer that had not.
 
- We corrected our own lab's score.  In both rounds it had first received too many points. The correction raised the models' scores. In the short round it did not change their order.
 
- Astra's checker was down for 15 minutes  in the long round because of us. It got no extra time.
 
- Sol hit a usage limit  at minute 65 of the long round and waited 70 minutes. The wait was not counted.

Plotune Grounded: how the benchmark works, and how to have your own model tested.

[See the Grounded Benchmark →](https://www.plotune.net/grounded/benchmark?article=grounded-benchmark-december-2026&entry_source=direct)

Source: https://www.plotune.net/research/articles/grounded-benchmark-december-2026
