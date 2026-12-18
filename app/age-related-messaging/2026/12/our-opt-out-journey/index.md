---
title: Opting-out of age-based messaging
description: Exploration of how parents understand, manage and control their participation in age-based messaging, including opting out, resubscribing and managing preferences.
date: 2026-12-18
tags:
  - consensual design
  - unsubscribe
  - user flow
  - identity validation
author:
  - Ash Finnegan
opengraphImage:
  src: /age-related-messaging/2026/12/our-opt-out-journey/opt-out-screen.png
  alt: Opt out page with a choice to keep receiving messages or unsubscribe

---

The opt-out journey has been a significant area of design work within the age-based messaging (ABM) programme.

While current cohorts are enrolled through a consensual model where participants explicitly agree to receive messages, the long-term ambition is to move towards a national service where eligible parents and carers are automatically enrolled. This reflects the anticipated public health value of delivering important, timely information throughout a child's early years.

As automatic enrolment increases, to follow the principles of consensual design, users must be able to easily stop receiving messages when they need to. For this reason, the opt-out journey forms a critical part of the service experience, ensuring users remain in control of their communications.

This work is particularly important because ABM is not delivering traditional appointment reminders or other transactional NHS communications. Instead, it provides developmental information, advice and support over a five-year period, creating unique considerations around consent, relevance, engagement and user control.

Only two people have opted out in the pilot- however we have gone for a different consensual model as we are asking users if they would like to partake in our trial. This has resulted in a large proportion of users disagreeing beforehand which may skew our results of the lack of opt-outs. The plan after our pilot is to resume our consensual model of automatically enrolling users ourselves. 


## User needs

Through design workshops and research, we identified the following user needs for the opt-out journey:

- as a parent, I want to easily stop receiving messages when they are no longer useful to me

- as a parent, I want to be able to restart messages if my circumstances or needs change

- as a parent, I want to understand what I am opting out of and what will happen when I unsubscribe

- as the NHS, we need to accurately record user preferences and ensure users no longer receive messages once they have opted out


## Design constraints

Several constraints influenced the design of the opt-out journey.

### Digital exclusion

The current journey requires internet access. Users must leave the NHS App message and navigate through a web-based flow before they can manage their subscription preferences.

### Identity verification

To protect user preferences and prevent accidental changes, users are required to verify their identity before completing the unsubscribe journey. This adds friction to the journey but is currently a necessary security requirement.

### Re-subscription

At present there is no defined route for users to opt back into the service once they have unsubscribed. This presents a challenge given that ABM spans five years and users' information needs are likely to change over time.

### NHS App constraints

ABM messages are delivered within existing NHS App patterns and components. This limits the extent to which message presentation and preference management can be customised.

### Preference management

The NHS App previously explored a broader "manage your preferences" capability. However, this work did not progress due to insufficient evidence of user value at the time, limiting available infrastructure for ABM preference management within the apps interface.


## Content considerations

One of the key design questions centred around language and user expectations.

We explored a number of different approaches, including:

- opt out - can imply a user previously opted in

- unsubscribe - suggests a permanent decision

- manage preferences - implies a greater level of control and ongoing management of communications

Understanding users' mental models and expectations became a key focus of the research.


## Research approach

Participants were shown ABM messages within the NHS App with one group, and the SMS messages with the other, before being asked to:

- Explain their understanding of the service
- Locate and complete the unsubscribe journey
- Explain their expectations of an "unsubscribe" journey and how they would expect to rejoin the service if they changed their mind

The research explored both usability and users' expectations around message preferences.

![Opt out page with a choice to keep receiving messages or unsubscribe](opt-out-screen.png "Unsubscribe screen that was used in testing")


## What we learned in testing

### Relevance or frequency is the biggest driver of opt-out

Participants were generally comfortable with receiving messages automatically. The primary reason users said they would opt out was not automatic enrolment itself, but a lack of relevance or too many messages. Messages perceived as generic, repetitive or not applicable to their circumstances were more likely to result in disengagement or opt-out behaviour.

### Users expect preference management rather than a final Opt-Out

Users expected a greater degree of control and often separated messages into two categories:

- important NHS information, such as vaccinations, appointments and health-related actions

- advice, support and developmental guidance

- several participants expressed a desire to receive essential health information while opting out of less relevant content. This suggests that users think in terms of managing preferences rather than simply leaving the service altogether

### Users were unclear about the ABM Service

Many participants believed messages were being sent by health visitors, midwives or GPs. Others associated the messages with Best Start in Life and viewed these as the same service.

As a result, participants often struggled to understand:

- who owned the service

- why they were receiving messages

- how they would rejoin the service in future

This lack of service identity created confusion throughout the unsubscribe and re-subscription experience. Users viewed subscription management as reversible and expected they would be able to change their decision as their circumstances evolved.

### Users expected an offline opt-out mechanism

Many users that viewed the SMS messages and were prompted to go through the online journey to opt out expressed the desire to have an opt-out capability via text; there was a familiarity with a "Text STOP to 1234" model of opting-out. Unfortunately, due to Notify constraints and privacy concerns this has been ruled out presently. 


## Design decisions

Based on the research, we have prioritised the following areas for further exploration:


- strengthened the ABM service identity and clarified its relationship with Best Start in Life/other communications

- improved message content to better communicate the value and purpose of messages (especially the intro message)

- explore preference management options rather than a simple unsubscribe model

- assess whether message categories/tiers could provide users with greater control

## Progress and next steps

Due to delivery constraints, we have decided to use a Qualtrics-based opt-out journey as the temporary solution for private beta. Qualtrics is he journey allows users to identify themselves, request to stop receiving messages and optionally provide reasons for opting out, which we then process on our end. We are still aiming to have our own solutions developed in time. 

In the meantimes, we presented our findings and proposed a reusable design pattern for managing certain communication preferences across NHS services. This includes highlighting in what situations the pattern can and can't be used. We are developing guidance to ensure that nHS services use a consistent approach to managing communication preferencing including opting-out or managing multiple choice of preferences. 

## Next steps

We will continue testing service iterations throughout the remaining cohort period.

Alongside this, we will:

- explore opportunities where usrs can rejoin ABM after opting out, ensuring that decisions can be reversed later

- validate whether message categorisation provides meaningful user value without adding complexity

- explore if there are other ways that we can work with Notify to allow a seamless opt out via SMS or the app

- long-term solution: Explore replacing the temporary Qualtrics journey with a more sustainable, service-owned preference management capability for the future
- using the upcoming inequalities research to understand and explore how trust, digital literacy and accessibility barriers may affect engagement with ABM and decisions to opt out

The long-term goal is to create an experience that balances public health benefits with user autonomy, ensuring users remain informed, engaged and in control throughout their child's journey.


