---
title: Using content components for patient messaging
description: We designed a tool to manage, share and test content components and patterns in NHS screening patient messages.
date: 2026-12-18
tags:
  - screening
  - content
  - nhs notify
  - messaging
author:
  - Stu Lorente-Cronin
  - Dan Johnston
opengraphImage:
  src: /screening/2026/12/post-title/image-name.png
  alt: Alternative text for the lead image
---

<p>NHS patient messages often use similar content and tested patterns. Or at least they should. The templates usually (but not always) start with best practice approaches and evolve through user testing.</p>
<p>Staying on top of different versions through lengthy approval processes is an administrative challenge. Ensuring that all updates cascade through to the many different messages and their various formats, is yet another cognitive burden.</p>
<p>What if we could write once and reuse infinitely? That’s what we had in mind when we combined our content and interaction design skills to prototype a message building tool – Screening Message Builder ©️</p>

## Why we did what we did

<p>In the bowel cancer screening service (BCSS), there are several different groupings of messages to send to people:</p>

<ul>
<li>invitations (including pre-invitations)</li>
<li>reminders</li>
<li>results (for both the GP and the patient)</li>
<li>retests</li>
<li>surveillance</li>
<li>discharge</li>
</ul>

<p>Within each of the groupings, there are numerous message templates to send to a person when anything changes in their screening record.</p>
<p>Each of these different messages might have more than one variation. For example, one for someone who has had a previous diagnosis and a slightly different one for someone with no previous diagnosis. Also, one version if their GP ‘endorses’ bowel cancer screening but another if their GP does not (don’t ask - that’s a whole other design history.)</p>
<p>So, the why is simply 100s of letters. All very similar. But not identical. If anything changes, say for example the eligibility age, then someone needs to make that change in every letter that includes it. A content designer’s idea of hell.</p>

![person raises hand through pile of paperwork](hand-paperwork.png)

## What we did and how we did it

<p>I started to explore different ideas for writing and storing content components centrally.</p>

### Prototype 1

<p>The first attempt was a simple document, designed using different heading levels and the built-in navigation pane.</p>
<p>Microsoft Copilot reviewed all of the letter templates saved in SharePoint and suggested common sections of content to group the components:</p>

<ul>
<li>greetings</li>
<li>introductions</li>
<li>explainers</li>
<li>actions</li>
<li>reassurance</li>
<li>accessibility</li>
<li>personal data statements</li>
<li>closures</li>
</ul>

<p>Within these sections, there can be a long version for app or letter alongside a short version for SMS. Keeping them close together makes it easier to compare and potentially change. This improves the process for drafting new message templates as content can be copied and pasted from the component library (like copying code from the NHS design system). Word is also quite useful for keeping a record of tracked changes and comments.</p>
<p>However, this approach falls short when it comes to a change in content as it still relies on copying and pasting into all the relevant templates. This leaves us open to errors and inconsistency. Also, sometimes it’s hard to know if content is suitable until you see it in context with other content.</p>

### Prototype 2

<p>Next up, I tried Figma. This required some guidance from our interaction designer Lasara and a lot of help from AI. I created a component page with separate layers for each of the sections in the Word document. I then created each message using a copy of the main component.</p>

<<<<<<< HEAD
![message component library in Figma](figma-components.png)
=======
![message component library in Figma](/screening/2026/12/using-content-components-for-consistent-patient-messaging/figma-components.png 'Figma component library')
>>>>>>> main

<p>This solved the problem for changing content. Any changes made to the main components were immediately updated in every message they had been copied to.</p>

<p>I’m no designer. Styling content in Figma to look anything like an NHS message, with things like correct font size and line spacing, is not in my wheelhouse. What I had created was a useful resource for storing the content I’m working on. But it was still going to require a lot of manual copying and pasting especially to show it to subject matter experts or end users in research sessions.</p>

<p>Back to the drawing board…</p>

### Prototype 3

<p>After a bit of a show and tell with Alex D-S, she suggested that Dan and I get our heads together and carve out some time to look at a different approach.</p>

<p>The NHS message builder prototype went through a couple of iterations. Initially, it was based on the NHS design system so you could view the content online and copy and paste the components into a new template. We struggled to make it possible for me to make changes, so all the work was going to funnel through Dan. The second iteration combined this approach with our prototyping kit. Now, I’m able to make changes on my local version and push them through to Dan to review and publish.</p>

![Home screen of the message builder prototype](message-builder-home.png)

<p>The prototype has 2 sections:</p>

#### 1. Content library

![Content library of the message builder prototype](content-library.png)

<p>This is where all the content components are stored. Still organised under the same sections as before. Using tabs, you can easily switch between variants for the NHS app or a letter.</p>

#### 2. Message builder

![Start message builder](start-message-builder.png)

<p>This is a tool that allows you to build a message. You start by choosing the format (app or letter) and then populate a frame with the relevant components. The other you select each component dictates the order they appear in, giving a little flexibility of the reading order.</p>

![Select message components](selecting-components.png)

<p>There is a chance to review your selection (in the style of a GOV.UK ‘check your answers’ page). This offers a quick route to changing any of the components used.</p>

![Review message components](review-message-components.png)

<p>Once your happy, you can confirm the components and preview the app message as it would appear on a mobile screen.</p>

![Preview app message](app-message-preview.png)

## What we learnt

<p>It’s hard to find a one size fits all solution to this problem. We now have a great visual way of sharing our content for signoff and testing. It’s also easy to manage and update. It doesn’t store a copy of the preview message if you start to build another. This means it doesn’t offer a reliable audit trail for changes made to content.</p>

## What we're doing next

<p>We want to style the options for previewing a message in other formats, starting with SMS. It would be great to be able to export the message components in a format that could then be saved alongside the findings from research sessions - potentially even just uploaded into Notify template.</p>

<p>If there is enough interest, we'll publish a follow-up design history in the new year about how Dan created the prototype. We would love to work with anyone else interested in this, to design something that can be used across screening and beyond.</p>