---
title: Increasing referrals to NHS Talking Therapies in West Yorkshire
author: Emma Parnell
description: What we learned from messaging people in West Yorkshire about referring themselves to NHS Talking Therapies.
date: 2026-12-18
tags:
  - research
  - messaging
  - mental health
---

Since mid-2025 the Talking Therapies team in Personalised Prevention Services has been working with the NHS Mental Health Policy and Behavioural Science teams to help more people in underserved groups self‑refer to NHS Talking Therapies. Underserved groups are people who are less likely to access services than we would expect, based on their representation in the wider population and the prevalence of common mental health conditions in their demographic.

A discovery found some of the barriers faced by people in underserved groups. During alpha, we ran a local pilot with one GP surgery to test some of our assumptions. We wrote about [what we learned from this experiment](/talking-therapies/2025/11/learning-through-small-scale-experimentation/). We have now run and evaluated a private beta with West Yorkshire ICB using national products and platforms.

## The problem and opportunity

Some people who experience common mental health problems are not accessing the NHS treatments which could help them to get better. This affects their wellbeing and, sometimes, their ability to work.

People aged 45 to 70 are under-represented in services despite having good outcomes. We chose to contact people who also have a long‑term health condition. This let us test how we can use both health and demographic data to target people. Hypertension, osteoarthritis, diabetes, asthma and coronary heart disease were indicated in the Population and Person Insight (PAPI) dashboard as the five conditions for which older working-age people also have the highest prevalence of depression.

Proactively contacting people about NHS Talking Therapies has a few potential benefits. It could help people to:

- find out about NHS Talking Therapies
- recognise that it could help them
- understand that they can refer themselves

This is a preventative approach, supporting people when their needs are easier to address.

While local providers have run targeted messaging campaigns using local insight and technology, it can be time-intensive to establish the partnerships required to access the data (via GPs). The technology doesn’t always have the functionality needed and campaigns come at a cost.

## Building on what we learned in alpha

We ran a local pilot in October 2025 to test one of our riskiest assumptions: that people would act on a message prompting them to get help with their mental health.

We also wanted to understand what this approach was worth to local service teams. What could we offer nationally that they couldn’t do locally themselves?

What we learned from our local pilot was that:

- proactively contacting people from under‑represented groups can help us reach people. Of the people who got a message, 11% clicked the link. Of these, 14% clicked out to the self‑referral form.
- the messages signposted people to 'Find a service'. This builds trust and helps people assess if Talking Therapies is right for them, but introduces a barrier in the referral journey that resulted in drop off.
- service providers were unable to attribute referrals to the messages accurately enough, so a different way to measure success is needed.
- the value for local services is access to data to enable a targeted digital approach. Their only access is via GPs, who are time poor, so campaign activity is usually concentrated on less targeted, more traditional channels.

The local pilot provided enough evidence to give us the confidence to move to a West Yorkshire wide private beta using national products and platforms.

## Designing and building a service that reuses national products and platforms

While the local pilot validated the value of the approach, it relied on local GPIT. After getting sign-off from information governance to start the private beta, we designed the service and technical architecture.

Cohorting as a Service (CaaS) and Select People for Invitation (SPI) are two national products that are already used to send vaccination and screening invitations to eligible cohorts for things like flu and Covid vaccinations and cervical screening. We wanted to build a service that could be accessed and used by local teams to target specific populations for services outside vaccinations and screening that could support people to stay well. NHS Talking Therapies is the first new use case to be explored.

The technical solution involved CaaS producing a cohort of people aged 45 to 70 in West Yorkshire with one or more of five specified long‑term conditions (hypertension, osteoarthritis, diabetes, asthma, coronary heart disease). The cohort was created by combining Personal Demographic Service (PDS) data with Hospital Episode Statistics (HES) data.

This cohort was then passed to SPI to apply campaign rules like phasing and exclusions before NHS Notify sent the messages and reminders.

The user journey was similar to the local pilot. Users received a text message (from NHS Therapy, not their GP this time), they clicked on the link to visit NHS.UK and find their local NHS Talking Therapies provider. We decided to continue sending people to NHS.UK despite the drop‑off in the pilot because it is a trusted site, allows people to assess if the service is right for them and enables a scalable approach. We simplified the journey to ensure it was as easy as possible for the user. We added a transparency notice and, if people wanted to opt out, they could call the Customer Contact Centre.

## Measuring the approach

Reach was measured with dashboards provided by NHS Notify. We could see how many messages were sent and how many failed. NHS.UK analytics gave us awareness metrics with click-throughs to NHS.UK, clicks out to the service provider’s website and the journey in between.

Conversion was measured by comparing the NHS numbers of the people in the cohort to the NHS numbers of the people receiving treatment – as shown in the monthly data reporting to NHS England.

## What we found

- 160,763 people messaged
- 21,612 clicked the link in the message (13.4%)
- 4,398 started the referral form (20.3% of people who clicked)
- 2,667 completed a referral (60.6% of people who started)
- 1,672 went on to receive treatment (62.7% of people who completed a referral)

Data analysis is ongoing to see how this compares to average referral rates and what uplift was achieved.

Alongside the quantitative measurement we also sent a survey to people who went on to refer themselves to services from the messages. Response rates were low, from self‑selecting people, but findings suggest the approach had value beyond the conversion rates with further positive indicators for increased awareness:

- 9 out of 25 people hadn’t heard of NHS Talking Therapies before receiving the message
- 16 out of 25 people didn’t know they could self‑refer to NHS Talking Therapies without seeing a GP first
- 13 out of 25 people told someone else about the message

People also shared their thoughts on the message content and receiving the message. Most were positive, saying the timing was right and that they hadn’t known they could refer themselves. A few mentioned concerns over the message being a scam and confusion over why they received it.

During the private beta we were unable to gather significant learning on how to design a scalable operating model to give direct access to national products for local teams. This is partly because the work is highly dependent on the roadmaps and strategies of other product teams but also because of the ICB changes happening. It appeared, at the time, that the roles for people who would use a service like this at ICB level did not exist and it would more likely be used by people working in Talking Therapies services.

We also know the accuracy of targeting could be improved with access to GP data (something that NHS England does not currently have the legal basis for outside of vaccinations and screening, hence using HES).

## What next?

Personalised Prevention Services is exploring if and how to scale this work. This includes options to roll out geographically, change the cohort or further experiment with the wider applicability of the approach outside of mental health.
