---
title: 'Language matters: how we talk about children’s vaccination records'
description: How we chose words for children’s vaccination records that describe what the record shows, without overstating what we know about the child.
date: 2026-12-18
tags:
  - MMR vaccine
  - vaccinations
  - content
  - user research
---

## Talking to parents

Our research with parents has shown that above all they want a clear, simple answer about whether their child is protected.

However, a digital record is only as good as the data that has – or has not – been fed into it. It cannot tell the whole story.

Parents assume that the NHS is all joined up, that the record is the full picture of their child’s vaccination history. This creates a design challenge. We want to meet parents’ needs without overstating what we know, or making unsafe assumptions. For example:

- when a child is on track, we want to give parents confidence and avoid creating unnecessary worry or calls to GP surgeries
- when things aren’t clear, we want that uncertainty to prompt a helpful conversation with a clinician, rather than causing panic or giving false reassurance

## Never assuming or overstating

Currently, no single system holds a complete vaccination record for a child. Records are spread across GP practices, child health information services (CHIS), school immunisation teams and secure and detained estates. Some children are vaccinated abroad. As we explored in an earlier post on [mapping childhood vaccination data flows](/check-childrens-vaccination-history/2026/04/mapping-childhood-vaccination-data-flows/), the data transfers between these systems can leave gaps, and the absence of a record does not necessarily mean a missed vaccination.

We don’t know what we don’t know, and our content has to reflect that reality. The most useful thing we can do is to show parents what we do know, and what to do if they know something we don’t.

## Talking about the record, not the child

All our content decisions are based on the principle that we’re informing parents about the record, not the child.

While a clinician can use their judgement to make an informed clinical decision, and adapt the way they communicate it to a parent according to context, a digital vaccination record cannot.

We know very little about the patient, we only know what’s in the data. That’s why below every vaccination record we say: ‘This record shows the information we currently have.’

### Missing records, not missed jabs

When a record is missing, we need to describe what we hold without jumping to conclusions about what happened to the child.

Early designs used labels such as ‘Not given’ or ‘Missed’, but a missing record is not proof that a child missed a vaccination.

User research also showed that ‘Not given’ could be misunderstood either as ‘the vaccine wasn’t given to the child’ (which is beyond our knowledge) or ‘you haven’t given us proof of this vaccination’ (which puts the blame on the parent). ‘Missed’ could also suggest that the child didn’t show up for their vaccination, which we have no way of knowing.

Now we use neutral language to say the only thing we’re sure of: ‘We do not have a record of this dose.’

### Calm, clear status banners

Tempting as it is to reassure parents of children who have all the doses specified by the NHS schedule, labels like ‘Fully vaccinated’ and ‘Protected’ would make claims about immunity and coverage that the record can’t support.

Vaccination schedules change, so what counts as complete today may not stay that way. Children with other health conditions, for example those who are immunosuppressed, may need additional doses.

The clearest and truest thing we can say in a status banner about children who have all the scheduled doses is that they are ‘Up to date’. This accurately reflects the child’s status, without making promises.

For the status banner when there’s a missing dose on the record, we decided to break our own rule to protect the patient.

The wording on the record itself, ‘We do not have a record of this dose’, is technically precise, but when we tested it, some parents thought the gap was an admin error that the NHS would fix on its own.

We chose the banner text ‘May be missing a dose’ to prompt parents to investigate without definitively claiming the child missed a vaccination.

### Naming doses outside the routine schedule

Sometimes a child has a dose that does not count towards their vaccination status because it’s outside the [UK Health Security Agency (UKHSA) routine schedule](https://www.gov.uk/government/publications/routine-childhood-immunisation-schedule/routine-childhood-immunisations-from-1-july-2025-babies-born-from-1-july-2024).

It’s important to be clear when an out-of-schedule vaccination does not contribute to a child’s overall coverage. A parent may see their child has the expected number of doses and question why the record still says ‘May be missing a dose’.

There are many valid reasons for children having more doses than the schedule specifies, but without context we can’t tell why, so we needed a neutral label. Our language evolved over several iterations:

- ‘Not counted dose’ stated why the dose was not contributing to the routine count, but it sounded like the dose was a mistake
- ‘Extra dose’ was less judgemental but it suggested superfluity, and looked wrong when it appeared as the 1st dose on the timeline

We settled on ‘Non-routine dose’ as the most neutral term to show that a dose sits outside the expected routine. We also updated the supporting content to explain that more than the typical number of doses is perfectly safe, and often necessary for some children.

![A dose card headed ‘Non-routine dose’, reading ‘Given 17 October 2020 (aged 9 months and 3 days)’, with a ‘View details’ link and the text ‘This vaccine was given before the age of 12 months, so it’s outside the MMR dose schedule. Read non-routine doses for more information.’](./non-routine-dose.png '**Figure 1:** A dose given outside the routine schedule')

## Never inferring what the record doesn’t show

We classify doses strictly by validity and sequence, never inferring missing history from the schedule.

The 1st valid dose on record is always labelled ‘1st dose’.

For example, if the only MMR or MMRV dose on a child’s record was given at 3 years and 4 months, it might actually be their 2nd dose, with the 1st dose missing from the data. Alternatively, they might have only ever had 1 dose. Without clinical context, our system cannot guess. All we can say is that according to the records we’ve received, this is their 1st dose.

## Simplifying severity with standard components

We initially explored using an amber status banner for records where a vaccination is due soon, or only slightly overdue, but dropped it because we couldn’t reliably define what ‘normal’ looks like across different local systems.

Instead, we simplified the design to just 2 states using standard NHS components.

![A green success banner headed ‘Up to date’ with a tick, reading ‘Freya is up to date with MMR (measles, mumps and rubella) vaccinations’.](./status-up-to-date.png '**Figure 2:** The success banner, used when we hold every scheduled dose')

![A yellow warning banner headed ‘May be missing a dose’, reading ‘Rosa may be missing a dose of the MMR (measles, mumps and rubella) vaccine.’](./status-may-be-missing-a-dose.png '**Figure 3:** The warning banner, used when a dose is missing from the record')

## Designing warnings that lead to conversations

A clinician looking at a record uses clues from beyond the vaccination record. They can investigate and piece together plausible explanations for gaps and mistakes in records, looking at other systems, other vaccinations, changes of address or GP, school moves. They can pick up the phone and talk to other clinicians, or a child’s parent. Then they can make a decision, based on risk, as to which action to take.

Digital services, as great as they are, can never do this. They have a limited view of records and will be missing context (for example, a GP migrating to a different IT system can affect record storage). Our answer to this is to make sure every warning leads to a conversation.

We initially put the ‘Contact your GP’ message in the help pages. We found that some parents did not click through to the help pages, even when they could see that their child might be missing a dose, so decided to add the warning message below the vaccination record.

![A dose card for the 2nd dose showing ‘No record’ and ‘We do not have a record of this dose’, followed by the caveat text and a blue box headed ‘Speak to your GP or school age immunisation service (SAIS) if:’ with 2 reasons and advice on booking an appointment.](./warning-below-record.png '**Figure 4:** The warning message shown below the vaccination record')

## What’s next

By being transparent about the limits of the data, while giving parents a clear next step, we can build trust without overstepping clinical boundaries.

We’ve recently tested this approach with real vaccination records. We’ll share what we learned in our next post.
