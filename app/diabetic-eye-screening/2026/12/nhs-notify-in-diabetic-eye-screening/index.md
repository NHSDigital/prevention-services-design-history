---
title: Exploring “What good looks like” for NHS Notify implementation in diabetic eye screening 
description: We designed NHS app-first user journeys for people invited for the first time to fixed appointments, tested NHS app message content using a working prototype, and introduced high level service design addressing complicated service delivery landscape.
date: 2026-12-10
tags:
  - diabetic eye screening
  - nhs notify
  - research
  - inclusion
author:
  - Magdalena Mips
opengraphImage:
  src: /diabetic-eye-screening/2026/12/nhs-notify-in-diabetic-eye-screening/Journey1a.png
  alt: NHS App invitation journey starting with NHS App notification.
---

For the past couple of months, we explored what good looks like for NHS Notify implementation in diabetic eye screening (DES) programme could look like. We designed NHS app-first user journeys for people invited for the first time to fixed appointments, and tested NHS app message content using a working prototype. We introduced high level service design addressing complicated service delivery landscape and collaborated with internal and external stakeholders. It allowed us to recommend actionable next steps.

## The service context

### How DES works
Diabetic eye screening is run by the internal NHS England national programme. It sets the standards, such as a service specification, and key performance indicators (KPIs), and oversees the delivery in the whole of England.  

DES is delivered by two external suppliers: IHI/InHealth and NEC. They provide software to local diabetic eye screening programmes (DESPs) and help them deliver the DES services. There are 55 local DESPs that run services in regions. Suppliers and DESPs are responsible for meeting programme standards and KPIs and have some reasonable flexibility in how they approach it. 

![A map of England illustrating locations of DESPs supported by one of the suppliers.](
DESPs_England_map_dh.png.png "Representation of DESPs locations and suppliers supporting them in England. The map contains public sector information licensed under the Open Government Licence v3.0.")

DES is quite a unique programme compared to bowel cancer screening or cervical cancer screening because it doesn’t have a one national platform that’s managed by NHS England, such as Bowel Cancer Screening System (BCSS) or Cervical Screening Management System (CSMS).  

DES is delivered by external suppliers who have their own pathway management systems and patient portals enabling some digital communication with participants. Letters use national templates set by the DES programme and can be slightly modified to address local needs. Currently, participants receive their letters by post and can see their digital versions in the patient portal. 

### How NHS Notify works 
[NHS Notify](https://notify.nhs.uk/) is NHS England’s national messaging system. It is integrated with the NHS app and allows services to contact patients through varied channels, such as NHS app, a text message an email or a letter, based on set routing (communication fallback). It has capacity to share standardised messages as well as [accessible formats](https://notify.nhs.uk/using-nhs-notify/accessible-formats) or [letters in other languages](https://notify.nhs.uk/using-nhs-notify/accessible-formats). 
It is already used by some screening programmes, such as [bowel](https://www.digital-prevention-services.nhs.uk/case-studies/clearer-introductions-to-bowel-screening/) or [cervical](https://www.nhs.uk/tests-and-treatments/cervical-screening/how-to-book/) cancer screening. 

## The approach we took 
This work had a few pillars. National programme would set the direction and share guidance. It was built on the best practice and other internal team’s learnings from using NHS Notify.  

Consultations about technical enablers of the service spanned topics from an NHS app proxy access, through a Reasonable Adjustment Flag roll out, to data connectivity and templates ownership model.  

Also, we sought clinical colleagues' advice, which was rooted in the principle of ensuring clinical safety as well as preventing healthcare inequalities. We started Equality Healthcare Impact Assessment (EHIA) and considered prior Equalities and Engagement work in DES pathways.  

The big part of the puzzle was suppliers' integration with NHS Notify. We engaged with the suppliers and orchestrated some of the collaboration between internal and external teams. Also, we considered the context of the Patient portal and its potential impact on the participant’s journey.  

Ongoing workshops and playbacks helped us bring all the pieces together, confirm the direction and agree the next steps. 

## Proposed design 
### User journeys 
The proposal sets out the vision for NHS Notify journey for the people who’re invited for the first time to DES screening appointment. 
People are eligible for it when they are older than 12 years old and diagnosed with diabetes [type 1](https://www.nhs.uk/conditions/type-1-diabetes/) or [type 2](https://www.nhs.uk/conditions/type-2-diabetes/what-is-type-2-diabetes/). We investigated varied risk factors and their potential role in an uptake of digital-first communications, through consultations with clinical colleagues and in the initial NHS app content research. 
We considered these two main use cases: 

**1. A person is aged 18 or over and is registered with the NHS app – NHS app message-first invitation journey.**

It may translate into a few user journeys, depending on someone’s circumstances and behaviour. 

**1a. A person is registered with the NHS app and uses notifications.**

![NHS App invitation journey starting with NHS App notification.](Journey1a.png "NHS-App first invitation journey when NHS App notifications are used.")

* NHS app message is sent.
* They see a notification informing them of a new NHS app message. 
* When they click on it, they’re taken to the NHS app Messages section, where they see the invitation to diabetic eye screening appointment and can open it 
* If they interact with the invitation, we consider them being invited.
* If they don’t open the NHS app message within 24 hours, NHS sends a text notification about a message waiting for them in the NHS app, with a link to NHS login profile on NHS.UK too – so that they can access it in a web browser if needed.
* If they don’t open the NHS app message within 24 hours, NHS Notify sends a letter by post invitation.
* If a person has access needs registered in the system, NHS Notify sends a relevant alternative format by post alongside the NHS app message. 


**1b.	A person is registered with the NHS app but doesn’t use NHS app notifications.**

![NHS-App journey starting with a text message notification.](Journey1b.png "NHS-App first journey when notifications are not used.")

* NHS app message is sent.
* They receive a text notification about a message waiting for them in the NHS app, with a link to NHS login profile on NHS.UK too – so that they can access it in a web browser if needed.
* If they don’t open the NHS app message within 48 hours, NHS Notify sends a letter by post invitation. 
* If a person has access needs registered in the system, NHS Notify sends a relevant alternative format by post alongside the NHS app message. 

**2. A person didn’t register with the NHS app, or is younger than 18 years old, or/and has a legal guardian – a letter by post invitation journey.**
* They are sent a letter by post. 
* Because NHS proxy access doesn’t have a messaging function yet people under 18 years old or/and with a legal guardian are sent a letter by post, addressed to their parents or a guardian, as it happens now. 
* If a person has access needs registered in the system, NHS Notify sends a relevant alternative format by post alongside the standardised letter. 

## Impact on the service processes 
When introduced, NHS Notify will impact service processes and current delivery responsibilities. DESPs and suppliers will manage the delivery of a pathway, and some communication will be handled by NHS Notify. National templates will be set us allowing for some flexibility to address local services’ needs. 

![A process of DES invitation process - from diagnosis and identifying a participant, through NHS Notify invitations, potential Patient portal use, reminders, taking a screening test and further communication.](Process.png "A process of DES invitation when NHS Notify and NHS App are used.")

## Accessibility and inclusion 

### Digital-first messaging  
Using the NHS App can help enhance accessibility for some of the participants with access needs such as sight impairments. The NHS App allows to use screen readers, zoom the content as needed to enhance readability.   
The NHS app message is written with accessibility and ease of use in mind – its structure and plain language support engagement. Its components and journeys are continuously tested for accessibility and improved based on feedback. Transitions between NHS app and Patient portals need to be considered. 
### Alternative formats   
Alternative (accessible) formats are still available to those who need them. NHS Notify will handle them based on data available in the system and send messages according to routing plans.  
### Preventing digital exclusion  
For those who’re never used the NHS app or don’t engage with NHS app messages, the journey starts and ends with a letter sent by post in a relevant format.   
Accessibility and inclusion will be monitored after the release, and the team will work to address any issues that arise. 

## What we’ve learned 
Implementation of NHS Notify in DES depends on many factors and is highly dependent on the external suppliers' capacity to integrate with the messaging system. Therefore, effective collaboration is key – this work can’t be done in isolation. There’re some challenges that are unique to DES, they need to be acknowledged and addressed, especially when impacting on user journeys.  Accessibility and inclusion need to be considered as part of the proposal. 

## Next steps 
### Supplier-led testing 
As Suppliers integrate with NHS Notify, the team will continue to support the process and collaborate with parties involved. Also, it will work with clinical colleagues and the programme ensuring clinical safety. NHS app message content will be slightly amended to include learnings from recent user research and allow for some of the suppliers needs (e.g. to add links to patient portals enabling to manage the appointment online). 
We considered locations for early adopters and identified potential candidates due to demographic and geographical richness; they will be a subject to further conversations with the national programme and Suppliers as part of any future test and learn approach. Timeline is dependent on several factors and to be confirmed.  
### Future proofing 
The team wants to learn from an early adopters release and be able to scale up use of NHS Notify quickly. Therefore, the next communication types need to be planned for, and to cater for quite complex DES scenarios (such as fixed, partially fixed, open appointments). NHS Notify templates ownership model also needs detailed design work to ensure it can balance national standards with local service delivery needs.  


![Alt text for an image](/your-service/2025/12/post-title/image.jpg)

This image has a visible caption:

![Alt text for an image](nhs-logo.png "Caption for the image")

