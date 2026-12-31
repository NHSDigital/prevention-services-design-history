---
title: Phases, missions, modules
description: The product strategy approach for delivering Rubie
date: 2026-12-31
author: Ben Kirby
opengraphImage:
  src: /breast-screening-pathway/2026/12/phases-missions-modules/missions.png
  alt: The evolution of Rubie, from dual-entry with NBSS, to source of truth, to working at scale
tags:
  - breast screening
  - product strategy
  - roll-out
  - beta
---

A slightly different design history today.

In the spirit of documenting decisions, it makes sense to also document why we’re pursuing a particular product strategy for delivering Rubie, the new breast screening service that will replace the existing National Breast Screening System (NBSS).

## A trilogy of problems

### The first problem: multi-team service delivery

Near the beginning of 2026 we found ourselves with three product teams on what was then referred to as any of:

- Digital breast screening
- The new digital service
- Manage breast screening
- MBS
- NBSS 2.0
- New NBSS
- NNBSS
- N²BS²

It’s safe to say that our users were quite confused.

We’ve since rebranded to Rubie (Run breast screening in England), which was an instant hit with our users. But as part of naming the thing, we also had to think about how we were going to deliver one service with multiple teams all pulling in the same direction.

Many of us who have worked on digital, citizen-facing services in the past are familiar with the model of autonomous teams that define their own backlogs and priorities.

But how does that work when each team only owns part of the whole problem? As the service standard says - solve whole problems for your users. And that goes doubly when replacing legacy systems, as you cannot remove the old thing until all needs are met by the new thing.

### The second problem: horrendous complexity

Any small piece of the world of breast screening is understandable by someone with enough time to learn it.

The combined weight of all of the pieces represents a staggering complexity that is only occasionally learned by someone with a fine mind, the motivation to do so, and a career in the industry.

To ask teams to learn it all, hold it all in their heads, and design the entire service all at once could be considered cruelty if it wasn’t so obviously laughable.

And yet we still had to achieve the end result of delivering a new service. We needed ways to break apart the scope and provide pockets of focus for teams to do good delivery, but in a manner that is easy to join up again.

### The third problem: the brownest of brownfields

“Greenfield” delivery is a term borrowed from property development where you would literally start with a green field before breaking ground.

Building around or on top of older technology (or “brownfield” delivery) is a mixed bag. It can complicate the problems to be solved, but sometimes it allows you to re-use what already exists, even if only temporarily.

Unfortunately for us, the existing “field” of NBSS is too old and impenetrable to be of use even temporarily.

For early live testing (before we’re confident that Rubie can stand on its own two feet), we were stuck in some form of dual-running with NBSS, likely involving chair-swivelling by our users. We needed to find the fastest safe exit route from dual-running.

## New language: phases, missions and modules

![Large-scale phases with smaller nested missions](phases-and-missions.png)

### Phases

NBSS covers the majority of the breast screening journey, from pulling down batches through to the hand-off to breast surgery teams for treatment. It is used for both routine and very high risk screening.

We looked for any opportunities to divide the whole into chunks that could stand alone. Despite its utility, “chunks” isn’t the most professional choice of word, so we needed a term for them as well.

There were two seams we could cut scope along:

- Routine versus very high risk screening. Whilst sharing many features, these are (mostly) separate protocols run in separate processes, sometimes even by different people within the breast screening office (BSO).
- Mammogram screening versus assessment. Breast screening is often thought of as two distinct halves. Everyone does the first half by having a mammogram (often referred to as “screening”, confusingly). The second half is only for those with an abnormal mammogram, where they’re brought back in for further assessment to determine if it is breast cancer.

Routine screening (just the mammogram part) has around two million participants per year. Approximately 80,000 of those are recalled for assessment. And about 40,000 women are screened in the very high risk programme per year.

Rather than define these in terms of features, we decided to think of them as periods of focus for our teams - or three distinct phases, each of which could likely last years, not months:

#### Phase 1: routine screening only

**Done when:** we can take any routine participant from cohort to mammogram result on Rubie, without NBSS.

We knew that this would entail some sort of hand-off back to NBSS to run the assessment journey for any participants who are recalled.

Our partner BSOs would be able to use Rubie for most or all of their mammogram screening volume.

#### Phase 2: routine assessment

**Done when:** we can screen any routine participant on Rubie.

At this point we could roll out to all BSOs. Very high risk would remain on NBSS.

#### Phase 3: very high risk

**Done when:** we can screen any participant on Rubie, routine or very high risk.

This is the point at which we could fully roll out Rubie and switch off NBSS entirely.

### Missions

The phases above are necessarily large, and are helpful for macro decisions and stakeholder discussions. But they don’t provide much direction for teams day to day.

Teams already set quarterly goals, but the gap between one quarter and a phase lasting multiple years is too large. We needed something more attainable that gave clear “X and not Y” direction for team priorities.

For lack of a better word, we called these things Missions. At one point we debated copying something like geological chronology to have eons, eras and epochs. But there’s value in using words that people understand already! (And which don’t convey a glacial pace of change.)

We only need to set out the missions now for Phase 1 - we can start to break down the later phases when we get closer.

Phase 1 in particular includes getting over the dual humps of first existing, and then existing without dual-running with NBSS.

Teams are ultimately faced with a constant head-to-head battle between the same two choices for priority - do you go deeper on what you’ve already done, or expand wider? Do you iterate based on feedback, or add new features?

Ultimately the answer is not 100% of either, but our particular environment creates pressure towards width first:

- To begin with, we can only use Rubie in live care by dual-running with NBSS. This creates manual data transfer per participant, which is a risk that grows disproportionately with scale (it’s easy to monitor 10 manual transfers, hard to monitor 100, near impossible to monitor 1,000).
- With no integration route with NBSS, we can’t do automated data transfer. This means we can’t take an approach where we pick off one piece of functionality for Rubie and roll it out fully, before tackling the next piece, and so on (often referred to as a strangler fig approach).
- We therefore can’t get live volume through Rubie until it can cover enough of the participant journeys through breast screening to not need NBSS involved. In particular, this transition would mark the beginning of using Rubie as the source of truth for a participant’s care, rather than NBSS. This requires a combination of feature coverage and robustness.

With no strangler fig option available to us, we needed a strategy to get to the point of source of truth for Phase 1 as efficiently as possible. We broke it down into three missions, with a fourth dedicated to scaling volume:

#### Phase 1, mission 1: happy path journey

**Done when:** we can take one live routine participant from cohort to mammogram result on Rubie. NBSS remains the source of truth.

This might still rely on lots of manual support as well as data transfer between NBSS and Rubie, and vice versa.

It is expected that journeys will still “fail over” safely from Rubie to NBSS.

#### Phase 1, mission 2: all journeys

**Done when:** we can take any live routine participant from cohort to mammogram result on Rubie. NBSS remains the source of truth.

Requires journey coverage either on Rubie, or in exceptional cases via manual means (paper forms).

#### Phase 1, mission 3: independent use

**Done when:** partner BSOs can use Rubie to screen participants up to mammogram result, with no direct input from the Rubie teams. Rubie becomes the source of truth for a participant screened with it.

Hardening of features to be robust enough for independent use, removal of manual steps, getting ready for scale.

#### Phase 1, mission 4: scale volume

**Done when:** partner BSOs can screen all of their participants up to mammogram result on Rubie. Rubie is the source of truth.

This does not need to be with all or even a majority of BSOs - this is about proving that a handful of them can use Rubie at full volume (or as close to as possible).

![The evolution of Rubie, from dual-entry with NBSS, to source of truth, to working at scale](missions.png)

Crucially, the missions are intended to be forcing functions across team scopes, to ensure we’re pulling in the same direction.

### Modules

Finally, we found a gap in our vocabulary for describing larger pieces of functionality for Rubie. Inevitably our old friend “chunks” found a lot of use to describe something larger than feature but smaller than product.

The trickiness was finding a term that didn’t already have prior baggage in NHSE, which ruled out many options like product, epic, feature, component, capability. We landed on modules.

Mission 1 ultimately became about building out the first versions of each of the modules, to get the end-to-end journey working for the first time. Each module will increase in maturity as we add more features over time.

The importance of modules will diminish as we move into Missions 2 and 3 and think more about layering on journeys. But it was very helpful for us early on to have shared language for these larger pieces, to debate the sequencing and assign to the scopes of the teams.

![An example module for mammogram appointments, with expansions to include the Gateway and mobile vans](modules.png)

## What have we learned?

### Shared language works

It pays to be specific with language. Communicating with colleagues is far cleaner and easier when you all use the same words to mean the same thing. Choosing and defining our words for the concepts above took a bit of effort, but we’ve seen the benefits within and across teams, and even with wider stakeholders.

We socialised the new language quite hard early on, and then reinforced it at every opportunity to get it to stick.

### A shared roadmap of phases and missions worked well for figuring out sequencing between teams

We were already having the discussions, but with the new structure we found it easier to focus on what was needed in what order.

Starting with agreed phases and missions gave us a lot of licence to say “that’s not for now, that’s for Phase X or Mission Y”. Much of deciding priorities is about saying no, and having pre-agreed rules makes that much easier.

### Be prepared to change the strategy if the assumptions change or break

The concepts of phases, missions and modules will stay - but their contents could fundamentally change if our core assumptions change.

Notably, since we first put this roadmap together we have stood up a new NBSS team with our new supplier. If they manage to find a way to integrate Rubie with NBSS, we might end up rewriting the whole playbook.
