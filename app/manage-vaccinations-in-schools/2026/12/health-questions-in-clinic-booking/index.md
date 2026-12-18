---
title: Health questions in the parents’ clinic booking journey
description: Why we took health questions out of the clinic booking journey for parents, what we learned when teams used it for real, and why we’ve now put them back in.
date: 2026-12-18
opengraphImage:
  src: /manage-vaccinations-in-schools/2026/12/health-questions-in-clinic-booking/parent-health-question.png
  alt: Screenshot of a page in the parents’ clinic booking journey asking ‘Does your child have any severe allergies?’, with Yes and No options.
tags:
  - flu vaccine
  - HPV vaccine
  - MenACWY vaccine
  - Td/IPV vaccine
  - MMR vaccine
---

Earlier this year, we added the ability for parents to book their child into a community clinic through Mavis. As of 17 December 2026, they also need to answer the health questions for each vaccination they’re booking.

That wasn’t always the plan. In initial design iterations, we included the questions in the journey from the start... then made them optional... and then took them out completely for the pilot. Teams used the service without them from the start of the pilot and through the first part of the flu season. In September, we decided to put them back.

This post explains why we went back and forth, and what we learned from parents and school age immunisation service (SAIS) teams along the way.

![Timeline showing health questions for parents included in early designs, then optional, then not asked from 19 May 2026 through the pilot and the first part of the flu season, and mandatory from 17 December. Clinic booking was piloted with 4 teams in the summer and went live for all teams in September.](timeline.png 'How health questions in the parents’ booking journey changed during 2026.')

## Why health questions matter

When a parent gives consent through Mavis for a school session, they also answer a set of health questions for each vaccine. The answers tell the team whether a child needs triage before they can be vaccinated, for example because of a severe allergy or a bleeding disorder.

Clinics often cover several programmes at once. A team might run a flu clinic but also offer catch-up HPV, MenACWY, Td/IPV and MMR vaccinations to children who missed them at school. So a clinic booking can need several sets of health questions, where a school consent form usually needs one.

## Starting with health questions in the journey

Our early research with SAIS teams found that they wanted consent and booking to happen together. Teams were using a mix of spreadsheets and other software to arrange clinic appointments, and told us an ideal solution would bring the consent response and the booking into one step.

After the first rounds of interviews with parents and teams, we designed the health questions into the booking journey. Teams expected them there, and parents were comfortable answering them (though there was a risk of selection bias, as most parents who agreed to take part in research were positive about vaccination).

But asking a parent to answer health questions for several vaccines, and often for several children, before they could book an appointment made for a long journey.

## Making them optional

To reduce the risk of abandonment in the booking journey, we let parents choose: answer the health questions while booking, or book first and answer them later using a link in their booking confirmation email. Either way, the team would have the answers before the clinic.

We tested this with parents in May 2026. One parent, booking for 4 children, chose to answer later. She was tired of answering health questions for other appointments and liked being able to do it when she had time. Another, booking for 3 children, answered straight away:

> I would do it immediately as if I say later there’s a tendency I might not remember.

Most parents we spoke to said they’d answer the questions there and then. But it’s hard to know from a research session whether that’s what most people actually do.

## Taking them out for the pilot

In May 2026, ahead of the pilot, we took the health questions out of the parents’ booking journey altogether. Where a child didn’t already have health answers, nurses would ask the questions in person at the clinic, using a new ‘triage in person’ status. We kept the questions about vaccine type (for flu) and about support the child needs at their appointment, to help teams plan clinics and prepare vaccine stocks.

We had several reasons for removing the health questions:

1. **The journey was getting long.** At the time, parents could book more than one child at once. Clinic bookings are also more likely to cover several programmes than school consent, so a parent booking for several children could face a lot of health questions before they could confirm an appointment. We were worried that too many parents would give up partway through.
2. **Not asking would rarely waste a trip.** Relatively few children need triage because of their health answers, and fewer still turn out to be unsuitable for vaccination. Mavis’s own data showed that only 2 in 10,000 children left a session unable to be vaccinated (and an order of magnitude fewer for flu). So, even without the questions, the risk of a family turning up to a clinic only to be turned away was very low.
3. **Most children would already have health answers.** Most children booked into a clinic would already have answered the health questions in a consent response for a school session. Needing to answer them for a clinic would be the exception rather than the rule.

Teams’ views also supported moving the questions out of the booking step. In a card sort with 35 SAIS staff, the most common place to put each contraindication and medical history question was after the parent’s response to the booking request but before the clinic. Only around 1 in 5 put them at the point of booking. In a survey in June 2026, 25 of 27 SAIS respondents said asking the questions at the clinic would work really well or make no difference.

The card sort fitted the optional design best: answers after booking, but before the clinic. Taking the questions out went a step further, and relied on the low risk of a wasted trip. Some SAIS staff were anxious about it, particularly for flu, where appointments are short and closely packed, so we agreed to watch it closely during the pilot.

## What the pilot told us

We piloted clinic booking with 4 SAIS teams over 4 weeks in summer 2026, observing clinics in person and remotely, holding regular calls and running dedicated support channels.

Overall, the pilot went well. Teams’ System Usability Scale (SUS) score rose from 34 for their previous clinic booking systems to 58 for Mavis. Teams liked that parents could choose their own times, and that automatic reminders cut the number of children who did not attend.

Health questions and triage were teams’ most common complaint, though. They told us about:

- time lost in clinics while nurses asked the questions in person
- children who couldn’t be vaccinated because the adult who brought them didn’t know the answers
- confusion between the ‘triage in person’ and ‘review health questions’ statuses
- phoning parents before the clinic to get the answers, which added to their workload

The pilot ran at a quiet time of year, so we expected these problems to grow in the busier flu season.

### Health questions are part of consent for teams

Arguably, the most important thing we learned was about how teams see consent.

In Mavis, booking a clinic appointment counts as consent for the vaccinations booked, with the health questions as a separate step. But for many SAIS teams, the health answers are part of consent, and a consent form without them isn’t complete. One team told us:

> I think not being able to book a clinic appointment unless we have a completed consent form is fundamental to ensuring a smooth running clinic.

Teams also pointed out that children are often brought to clinic by a grandparent, sibling or other relative who can’t answer the questions on the parent’s behalf.

## Putting the questions back

At the end of the pilot, we considered 3 options:

1. Keep health questions out of the booking journey.
2. Make them optional again, reducing the number of children arriving with unanswered questions.
3. Make them mandatory, as several teams had asked.

In early September 2026, we decided to make them mandatory for parents.

Our guiding principle in Mavis is to put the child’s needs first, then parents’, then SAIS teams’. Asking the questions at booking means the parent, who knows the answers, is the one giving them, and the child is less likely to leave the clinic unvaccinated.

Our main concern was still that parents might give up partway through a longer journey. 3 things reassured us:

- Mavis data from the school consent journey showed that only 1.4% of journeys were abandoned at the health questions.
- By the time of the pilot, parents were booking for one child at a time, so the questions would lengthen the journey by a similar amount to school consent.
- When a parent books more than one vaccination, Mavis asks any question shared between them only once.

![Screenshot of a page in the parents’ clinic booking journey asking ‘Does your child have any severe allergies?’, with Yes and No options.](parent-health-question.png 'Parents now answer each health question as part of booking. A question shared by several vaccinations, like this one for flu and HPV, is only asked once.')

We considered sending different booking links depending on whether a child already had health answers, so some parents could skip the questions. We rejected this because parents share booking links, existing answers might only cover some of the programmes being booked, and older answers may no longer be accurate.

### Optional for SAIS teams

When SAIS teams book an appointment themselves, for example for a parent who phones in, the health questions are optional. This lets teams move existing bookings from other systems into Mavis, even where those systems didn’t collect health answers. We expect teams will still ask the questions when they take a new booking over the phone. And because teams book for a specific child, Mavis doesn’t ask questions the child already has answers for.

![Screenshot of a page in Mavis asking ‘When do you want to submit the parent’s answers to the health questions?’, with Now and Later options.](team-health-questions-choice.png 'When booking on a parent’s behalf, SAIS teams can record the health answers now or leave them until later.')

## The flu season so far

We made the decision before the flu season started, and the change went live on 17 December 2026, alongside other priorities.

On the whole, teams have got through the first part of the flu season well. Feedback from flu clinics confirmed what the pilot told us: nurses were sometimes going through consent again with parents who thought they’d already done it by booking, and teams found it harder to plan how many nasal sprays or injections to bring (due to children being in a status of “Needs consent” rather than a vaccine-specific “Due vaccination” state).

There was a positive side, too. One team noticed that the missing health answers showed that families were booking into clinics even though they hadn’t responded to the school consent request, so clinics were reaching children that school sessions had missed.

We’ve also made the consent given through a clinic booking easier to see in Mavis, as it had been causing uncertainty about why a child had a particular status in a clinic session.

## What we’ll be watching

Now that the change is live, we’ll be looking at:

- how many parents abandon the booking journey at the health questions, compared with school consent
- whether teams spend less time on triage at clinics and on phone calls beforehand
- whether clinic triage statuses and vaccine requirements are now clear to teams

## What we learned

Taking the questions out was a pragmatic choice, based on good evidence that it rarely affected whether a child was vaccinated. It kept the journey short for parents and let us pilot sooner.

But real use showed us something research sessions hadn’t: for SAIS teams, health answers and consent are considered together — even if largely due to historical systems gathering them together — and unanswered questions cost them time in clinics that are already busy. Putting the questions back costs parents a little more time in booking, but saves time for both the parent and the team during the session, and makes it easier to prepare the right proportion of vaccines.
