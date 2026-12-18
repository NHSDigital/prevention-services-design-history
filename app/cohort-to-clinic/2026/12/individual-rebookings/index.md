---
title: "What we learned about rebooking appointments"
description: Learnings from user research into individual appointment rebookings
date: 2026-12-18
tags:
  - appointments
  - rebookings
  - discovery
author: Kathryn Murphy-Wright
---

Our earlier [discovery on clinics and appointments](/cohort-to-clinic/2026/05/what-we-learned-about-clinics-and-appointments) found that rebooking took up a lot of time for breast screening office (BSO) admin staff. We visited BSOs to see how staff handle requests and where they face challenges.

This design history focuses on the four main themes we identified in relation to individual appointment rebooking.

![Screenshot showing the appointments screen BSOs use to rebook participants in their current system, NBSS. There are three main sections - a short summary of the participant's details across the top, a column showing appointment slots to the left, and on the right hand side, a box showing events in the participant's current screening episode)](NBSS-test-appointments-view.png "Screenshot of the NBSS appointments screen BSOs use to rebook participants (test data)")

## Suitable capacity is difficult to find
We heard from BSOs that finding capacity can be challenging as there’s no easy way to see where the gaps are to backfill. While the National breast screening system (NBSS) has a ‘next available’ button which can be used to find an available slot, this only searches within the current clinic and doesn’t account for special appointment needs. Staff must scan diaries to find suitable gaps, making capacity hard to find – particularly for special appointments requiring longer timeslots.

Some BSOs stop slots in their clinics to reserve them for rebookings. However, until the slots are unstopped, ‘next available’ won’t find them. Instead, staff have to remember where reserved slots are usually placed and look for them manually.

## Cognitive load for admin staff is high
Observing staff handling rebooking requests highlighted the cognitive load placed on BSOs by current processes. Staff multitask between navigating systems and speaking to participants, while deciphering information and making quick decisions about booking. 

Screening episodes can only be open for a maximum of 6 months so staff have to manually calculate how old the episode is and make decisions about whether a new episode needs creating. 

Staff check the record for a special appointment flag and ask about breast implants, disabilities or physical restrictions, and recent mammograms. From that information, BSOs have to quickly decipher whether to book the participant and which location, appointment type and duration they need.

Once suitable capacity has been found, staff also have to decide whether to send a letter and, if so, which letter type should be sent. 

These processes rely on BSO staff making important decisions quickly and with little support from the system, increasing both effort and the risk of mistakes.

## Special appointments need better support
The problems we found with scheduling special appointments in our earlier [discovery on clinics and appointments](/cohort-to-clinic/2026/05/what-we-learned-about-clinics-and-appointments) also affect rebooking.

BSOs told us that the reasons recorded against special appointment flags in NBSS give them limited information to understand the participant’s appointment needs. Deciding when and where to book the participant relies on staff’s interpretation of these needs and local knowledge of which sites and clinics may be appropriate for the participant.

Staff cannot search across clinics for gaps of particular lengths. Instead, BSOs rely on their local knowledge and memory to make educated guesses about where suitable capacity might be found.

Staff book the participant into one slot, then switch to another NBSS screen to hold any extra time needed before or after the appointment. This extra step takes time and could be easily missed.

## System limitations affect participants too

While this research focused on understanding admin staff’s experience of rebooking, findings also highlighted the impact of limitations with the current process on the participant experience. 

Participants who want a date beyond the BSO’s confirmed availability have to call back nearer the time to book. In the meantime, the BSO must cancel their existing appointment and close their screening episode as a temporary opt-out.

BSOs told us that if a participant is booked into an appointment at short notice, it isn’t always possible to send an updated letter as it wouldn’t arrive in time. Additionally, there are cut-offs for third-party suppliers sending reminder texts, meaning participants booked in after the cut-off won’t get a reminder. There's also a chance that participants who change their appointment after the cut-off may still receive reminders for their old appointment, which may cause confusion.

## Future considerations

Findings from this research have raised some design considerations for the team to explore as we think about how rebooking could work in Rubie:

- How might we support BSOs to more easily locate suitable capacity for rebooking across clinics, including special appointments?
- How might we reduce the amount of manual work and decision-making required to rebook a participant?
- Where there is a need to make manual decisions, how might we better support staff with timely information?
- How might we improve the participant experience around booking confirmation and reminders?
- How might we improve the experience for both staff and participants where someone requests to be rebooked beyond the BSO’s confirmed capacity?
- How might we support BSOs to offer participants a consistent way to change their appointments online?
- How might we better support BSOs with managing special appointments?

However, further research to validate findings with additional BSOs and better understand the participant experience is recommended before we design solutions.

Future work will also look at the process of initial appointment booking. As this is closely related to rebooking, many of these considerations may also be relevant to consider as we look to research and design a future appointment booking experience.