---
title: Developing an AI agent to support information governance conversations
description: Using data effectively, in a safe way, is essential to improving health outcomes. We've explored how AI could enable teams to understand the policy landscape so they ask better questions. 
date: 2026-12-03
tags:
  - AI
  - prototype
  - information governance
  - safety
author:
  - Alistair Ruff
  - Oli Lovell
opengraphImage:
  src: /policy-and-communications/2026/12/developing-an-ai-ig-coach/Guidance.jpg
  alt: Screenshots of four different pieces of guidance of how to approach IG within the NHS
---

Information governance (IG) matters in the NHS. People expect their data to be stored safely, used appropriately and for their benefit. The consequences of getting it wrong are serious, but it also needs to work well enough that data can be used to improve health outcomes.

We’ve been testing one way of helping delivery teams in the Digital Prevention Services Portfolio (DPSP) have better, earlier conversations with IG colleagues. We're calling it an AI "coach" and it's still an experiment for now. Most of what we've learned is about the problem and the challenges of developing AI prototypes, rather than whether an Agent is the best answer.

## Understanding the outcome we want to achieve

We started by understanding how teams currently work. We read the guidance, reviewed team weeknotes, spoke in depth with IG specialists, surveyed people who complete data protection impact assessments (DPIAs), and interviewed eight of them. We then mapped the service to compare the process on paper with people's experience of it.

This gave us four goals:

- explain IG concepts, and what a good DPIA contains, clearly and accessibly
- make it clear when to start a DPIA, and what teams can and can't do before it's complete
- help everyone involved build assurance into their normal workflows
- build a shared view of the outcomes that delivery and assurance roles are working towards

Some of these are quick fixes. Others are cultural change that will take longer, so we didn't tackle them all in the same way or at the same pace.

## Updating and clarifying guidance

The clearest immediate gap was that there was no one agreed version of the intended approach. Teams had already created their own Confluence and SharePoint pages, so approaches differed and IG colleagues faced extra coordination. Working with IG specialists and team representatives, we agreed a single description of the approach and published it on SharePoint. We also discussed it with communities of practice, framing keeping data secure as a user need of our services.

A single source of guidance was a useful first step, but it wouldn't change the quality of conversations or DPIAs on its own. So we explored what else might help.

![Screenshots of four different pieces of guidance of how to approach IG within the NHS](Guidance.jpg)

## Prototyping using notebooks

There was a lot of appetite to automate the completion of DPIA templates, which in theory was possible using [Power Automate](https://www.microsoft.com/en-us/power-platform/products/power-automate/), a low-code business process automation tool. Licence and permission limits stopped us, but we also realised the approach would favour completing the document over improving the team's thinking and decisions.

Instead, we tried a Copilot notebook as a drafting companion. We built several versions with different sources and prompts, then watched colleagues use it in informal usability sessions and asked them to review the output.

## The importance of the right inputs

It was obvious that a tool that depends on good inputs has to make that finding and adding those inputs easy. Notebooks only answer from the sources you give them. That helps prevent hallucinations and irrelevant answers, but it puts the burden on the user. People new to DPIAs didn't know which documents to add, and in a short session most skipped through the 'boring' part of finding documents to add so they could start using the chat interactions straight away. Testers also wanted it to draw on external advice as well as internal documents, which wasn't possible.

![Screenshot of a Copilot notebook with content about Information Governance](Notebook.jpg)

## Rapidly changing tools

Shortly after we shared the notebooks for wider testing, Microsoft redesigned them and our examples and instructions stopped working. Features also move between basic and premium licences of AI tools. We can't assume that what works today will work for others next month, so we now share what we learn about the approach rather than step-by-step instructions. But that makes it challenging to scale a single approach, even within a single organisation.

## Developing the agent

Because we needed external sources as well as internal documents, we moved to a Copilot agent, which needed its own licence approval. We also saw that delivery managers were already building their own tools to automate reporting and analyse relevant weeknotes, which built our confidence that teams would find this kind of tool useful.

We're now trialling the agent as a coach for conversations with IG colleagues. It isn't designed to replace IG expertise or fill in a template doc. It aims to give teams earlier and more frequent feedback, so they can test their thinking and bring better-prepared proposals to the specialists.

The Managing my health team tested it for their data matching experiment and gave helpful feedback:

> The options it offered after answering each question were good for people of different experience levels. You could choose to record and continue, explore options, or have an action list defined to learn more and gather more evidence. It asked me if I wanted to revisit sections when some of my answers changed and highlighting the difference between the long-term plan and the immediate experiment was especially helpful.

We’re hopeful that giving teams this kind of access early in their work will mean that they are able to bring more informed proposals for data use to IG colleagues, rather than needing multiple meetings to get to the same point.

## Promising, but not a silver bullet

Developing the tool has taught us a lot:

- guidance needs a single, agreed home before any tool can help
- AI tools reward preparation, which new users are least equipped to do
- tooling changes faster than workflows can be documented
- the risk of automation is entrenching a process that should be redesigned, so we want to improve how the process works, not just speed it up

We still believe the best route to "safe by design" is embedding NHS-specific expertise, including clinical and IG, in multidisciplinary teams. The agent is one step towards making that easier. We'd like teams to tell us how they use it and where it falls short.

We are still a bit unsure about:

- the need for all conversations to be powered via an agent powered by a large language model. Lots of the questions are simple decision trees, so we’re exploring ‘offline’ options.
- the risk of giving teams false confidence that they know the answers, and the impact that could have on relationships with SMEs - if they rely too heavily on the agent’s suggestions

## Next steps

We've got more teams lined up to trial the coach, and want to get their feedback before improving it or changing direction. We're also aware that there's other people exploring similar challenges and potentially similar solutions across the NHS, so would be keen to hear from any others actively looking at opportunities to improve assurance processes.
