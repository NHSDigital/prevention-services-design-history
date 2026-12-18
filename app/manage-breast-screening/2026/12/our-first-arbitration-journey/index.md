---
title: Our first arbitration journey
description: Designing our first arbitration journey for deciding cases where image readers disagree
date: 2026-12-17
author: Ed Horsford
opengraphImage:
  src: /manage-breast-screening/2026/12/our-first-arbitration-journey/5-arbitrate-case.png
  alt: Main arbitration opinion page with buttons to decide the outcome, thumbnails of the images, and medical summary, with tabs to access the first and second read opinions.
tags:
  - beta
  - prototype
  - breast screening
  - image reading
  - arbitration
---

## About arbitration

After a participant has their screening mammograms taken the [images need to be reviewed for abnormalities](/manage-breast-screening/2025/04/understanding-image-reading/). This is called ‘image reading’ or ‘film reading’. This is done by two image readers independently reviewing the images and giving their opinion. If the two opinions are the same, the next stage of the process can continue, informing the participant of the result of their screening.

### What if they don’t agree?

Arbitration is the process used to decide the outcome of cases where the initial two image readers didn’t agree. It could be a third person arbitrating, or more commonly it’s a group of image readers together in a meeting (called a ‘consensus’ meeting). For this post we will refer to both as arbitration. When arbitration happens the readers will review the case and mammograms in detail, and what the first and second readers gave as their opinion. They may agree with one or other of the initial readers, or they may decide something else.

A group of readers in an arbitration session could include one or both of the original readers of a case, though now they are wearing a different hat and need to think differently. Commonly if arbitration is being done by a reader on their own, they will avoid arbitrating cases where they were already a reader.

## How arbitration differs from image reading

Many parts of arbitration are fundamentally similar to image reading - the arbitrators need to see the images and relevant medical history, give an opinion, and possibly give detailed opinion notes.

The key differences are:

- there are multiple readers involved that need to be recorded
- users need to see the opinions that led to the case coming to arbitration
- this is the final opinion that directly influences what happens next

Whilst image reading cases might have a cancer rate around 3 to 6%, the rate of cancers in arbitration will be significantly higher, as these are generally either all the borderline cases, or explicitly include any cases where cancer was spotted. This doesn’t affect our UI, but does affect how long each case takes, and we should expect the ‘recall for assessment’ journey will be used more frequently together with working on annotations.

## The rules for what makes a case come to arbitration

The simplest rule for arbitration is that if readers agree (they are ‘concordant’) then the case can get an outcome. If they disagree (they are ‘discordant’), it goes to arbitration.

The rules can be much more nuanced than this though depending on what counts as agreement, or local policy set up to help manage the appropriate volume of cases.

A common rule used by some breast screening units (BSUs) is to ‘arbitrate all recalls’. This means that if either of the first or second reader gives a recall opinion (either technical recall or recall to assessment), then the case will go to arbitration. Some units may choose to do this where their recall rate is higher than the national average, and this can provide some balance to make sure participants aren’t brought back to assessment unnecessarily.

Rubie plans to collect more detail in image reading opinions, and this raises questions about what counts as ‘agreement’. In the existing service where one or more images need retaking, image readers can just choose ‘technical recall’. Two readers choosing this would usually immediately lead to a technical recall outcome. With Rubie, readers are also asked which images specifically need to be retaken. This means there’s a possibility that both readers can give an opinion that a technical recall is required, but disagree on which images. We’ll need to decide if this counts as being ‘discordant’ and should go to arbitration to decide; or else if it’s ‘concordant’ and someone later will need to decide which images.

Thankfully whilst the rules that decide what cases go to arbitration can be complex (and we will likely need to iterate or let BSUs customise them), they don’t otherwise need to affect the design. Once we have a finalised first and second read we can apply the rules and either decide on an outcome, or else pass the case over to arbitration.

## Our first designs

### Image reading dashboard

There’ll usually be far fewer cases requiring arbitration, and an arbitration meeting can aim to complete all of them. We’re starting with a similar [batched approach as image reading](/manage-breast-screening/2026/02/reading-in-batches/), but expect we will likely want to offer an option to read all available cases.

![Our image reading dashboard, where users can start a reading or arbitration session.](1-image-reading-dashboard.png 'Our image reading dashboard, where users can start a reading or arbitration session.')

### Telling us who is arbitrating

In the existing service only the current user can be automatically logged as an arbitrator. Other readers may get noted down on paper. It’s important to know who was involved in the decision for clinical safety and having a clear record of decision making. When starting a session we’ll ask if it’s just the current user or if others are involved. If it’s just them, then we will default to not letting them arbitrate cases they were already a reader on.

In these first designs we don’t support changing these names once you’ve started a session. If someone leaves the arbitration meeting early, users can stop the current session and start a new one. In a future iteration we can look at letting this be edited as you go.

![After choosing to start a session, we show a page asking who is arbitrating, with a choice of ‘just me’ or ‘me with other people’. The page lets users know that not all cases are available at this time as 2 are awaiting priors or have an issue.](2-start-arbitration-session.png 'Readers need to tell us whether they are arbitrating alone or with other people')

![The ‘Who is arbitrating?’ question with ‘Just me’ selected, revealing a ticked checkbox labelled ‘Exclude cases I have read’.](3-exclude-self.png 'If a reader is arbitrating alone, we will default to excluding cases where they were a reader')

![If the user tells us they are arbitrating with other people we show a checkbox page asking who else is with them, together with a list of reader names](4-who-else.png 'If a reader is arbitrating with other people, we ask who is in the session')

### Arbitration outcome page

This page is nearly identical to the image reading opinion page, but with the addition of some tabs to provide access to the first and second reads. We’ve intentionally made them an extra click. This allows arbitrators to review the case without being influenced by the existing reads (reading blind) if they want to. They are in control over when they see them. Some units will look at the cases blind, whilst others look at the reads first. This supports both approaches whilst not requiring us to build a configurable UI.

![Main arbitration opinion page with buttons to decide the outcome, thumbnails of the images, and medical summary. There are a set of tabs letting users access the first and second read opinions.](5-arbitrate-case.png 'The main opinion page is similar to image reading, but introduces a tab that contains the first and second read opinions')

The existing reads and any collected details are shown. This is similar to our designs for [comparing image reader opinions](/manage-breast-screening/2026/03/comparing-image-reader-opinions/). Arbitrators can choose to adopt one of the opinions, or they can ignore them and give a new opinion.

![On the tab for existing opinions, readers are shown the first and second read opinions side by side. For each they have a button to use the read as the outcome](6-existing-opinions.png 'Arbitrators can compare the first and second read opinion and optionally choose to use one of them as the outcome')

In all routes, we show a confirmation page before the decision is saved. If the arbitrators have adopted an existing opinion, this gives them an opportunity to adjust it if they want. This will only affect the arbitration decision - the original reads are left untouched.

![Confirmation page before the outcome is decided. It shows the data from the selected read with ability to change any part of it.](7-confirm-outcome.png 'After choosing to use an existing opinion as the outcome, they get a confirmation page from where they can double check things or make any necessary changes.')

![Arbitration session overview page which shows all the cases arbitrated so far together with their outcome. Users can go back to cases individually or resume reading.](8-session-overview.png)

## Next steps

There is more still to do in arbitration, but we think these designs meet the core needs for our first tests.

We anticipate further work on:

- letting the names of the arbitrators be changed once a session has started
- giving arbitrators a dedicated space to add notes for assessment
- more control over picking and choosing bits of each of the first and second reader’s opinions or annotations
