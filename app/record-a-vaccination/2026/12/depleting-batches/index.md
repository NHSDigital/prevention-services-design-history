---
title: The problem with depleting batches
description: What does depleting even mean? Why it's caused problems and what we're changing.
date: 2026-12-18
tags:
  - vaccinations
---

What does depleting even mean? Why it's caused problems and what we're changing.

## Background

Vaccination records must include the batch number and expiry date of the vaccine product. 

To capture this information, Record a vaccination (RAVS) doesn't ask users to input the batch number and expiry date each time they record a vaccination. Instead, users add details of a batch in the Vaccines section of RAVS. 

![Add batch screen in the Vaccines section of RAVS where users have to input a batch number and expiry date.](add-batch.png)

And once that is done, the batch appears in a list of available batches to select  when you record a vaccination. 

![Which batch are you using? screen where users select the batch they are using.](select-batch.png)

As well as being able to add vaccine batches in the Vaccines section, users have until recently also had an option to deplete a batch that was no longer needed.  If you depleted a batch in RAVS, that batch would be listed as inactive in the Vaccines section and it would no longer be available to select when you record a vaccination. 

![Screen showing batches of Adjuvanted Trivalent Influenza Vaccine (aTIV) with a "Deplete" link next to all the active batches.](adjuvatned-with-deplete.png)

This was especially useful for organisations doing large numbers of vaccinations and using lots of different batches. When they'd used up a particular batch, they could deplete it in RAVS. This would make the list of batches available to select in the recording journey shorter and reduce the risk of a user selecting the wrong batch. 

## The problem with depleting

While being able to deplete a batch was a useful feature for some of our users, we also heard from feedback that the way we had designed it was problematic.

### The term "deplete" is not well understood

The term "deplete", although familiar to some users who had previously used other vaccination systems that had a deplete option, was not widely understood.  

### Depleting could not be reversed

A depleted batch could not be reactivated. Nor could a batch with the same number and expiry date as a depleted batch be added to RAVS.

We had designed depletion on the assumption that once a batch was depleted in RAVS that exact batch would not be needed again for future vaccinations. 

But we learned through feedback and user research that an organisation might get more than 1 delivery of vaccine stock with the same batch number and expiry date. 

For example, a pharmacy might use up stock of a particular batch of flu vaccines in mid-October, deplete the batch in RAVS, and start using a different batch. But then a few weeks later they might get another delivery of stock with the same batch number and expiry date as the batch they had depleted in mid-October. And at that point they would not be able to add the batch to RAVS as you cannot add a batch that already exists in RAVS.  

The only workaround was to add a suffix or prefix to the batch number so that it was not identical to that of an existing depleted batch. But doing this introduced inaccurate data. 

### Depleting did not happen immediately

When a user depleted a batch, we asked them to set a depletion date. But that date could only be in future – at earliest the next day. 

We had chosen not to allow depletion to happen immediately because we wanted to avoid a scenario where one user depleted a batch while another might be recording a vaccination. By delaying depletion till the next day, we could make it happen just after midnight when it was  unlikely anyone would be recording a vaccination. However, users found this confusing and wanted to be able to deplete a batch immediately.

## What we changed

We decided to replace depleting with functionality to deactivate and reactivate a batch. 

Deactivating a batch works in a similar way to depleting but is reversible. A deactivated batch, like a depleted batch, cannot be selected in the recording journey. But crucially it can be reactivated if an organisation gets more stock from the same batch later.

Our new design for a vaccine product page has 2 tabs. The default view shows the Active batches tab with a **Deactivate** link next to each batch. 

![Abrysvo vaccine product screen showing active batches with a link to deactivate each batch.](abrysvo-with-deactivate.png)

If you select **Deactivate** next to a batch, the next screen informs you that you will not be able to select the deactivated when you record or edit a vaccination, but you can reactivate it anytime. There is a **Deactivate** button to confirm you want to go ahead.

![Screen shown when a user selects to deactivate a batch.](deactivate-batch.png)

The Deactivated tab of a vaccine product page shows deactivated batches with a **Reactivate** link next to each batch.

![Abrysvo vaccine product screen showing deactivated batches with a link to reactivate each batch.](abrysvo-with-reactivate.png)

We chose the terms "deactivate" and "reactivate" because they are used elsewhere in RAVS and familiar to users. 

We changed the RAVS logic so if users added a batch with the same number and expiry date as a deactivated batch, we would no longer prevent that batch from being added but instead we would reactivate the deactivated batch. In this scenario, we displayed a success notification saying "Batch xyz reactivated" rather than "Batch xyz added". 

We also decided that deactivating a batch should happen immediately. We thought the risk of a user deactivating a batch while someone was recording a vaccination with that same batch was small. If this did happen, we would display an error page when the user tries to save the record. This would tell them the batch they selected needs to be reactivated before they can record the vaccination.  

## What users told us

We shared the new designs with 9 organisations, mostly by visiting pharmacies in person and showing the prototype, but also via remote Teams calls. 

The key things we learned:

* Participants found the term "deactivate" more intuitive than "deplete".
* They thought reactivating a batch was quick, clear and easy.
* Allowing a deactivated batch to be re-added was helpful and participants thought the success notification was clear.
* Some people thought being able to add extra information about why the batch was deactivated would be helpful for audit purposes.

## What next

These changes are currently being developed and we hope to get them live in January 2027. 

In the meantime, earlier this autumn a few organisations contacted us to ask how they could re-add a depleted batch. Not being able to do this was preventing them from recording vaccinations. The only workaround was problematic as it involved amending the batch number (adding a suffix or prefix) and therefore entering inaccurate data.

Although our designs for the new deactivate/reactivate batch functionality were ready, the dev team could not pick them up immediately because of other priorities. 

We decided that in the short term it was better to remove the deplete option completely, rather than run the risk of more organisations adding inaccurate batch details as a workaround to re-add a previously depleted batch.

 So we removed the option to deplete a batch in early November. 

Since then, we've had a flurry of requests from users asking to reinstate the deplete option and questioning why we removed it. The feedback has highlighted how important this type of functionality is to our users. It's also told us that we did not do enough to communicate this change – but more on that in a future design history on telling users about updates to RAVS.   


We are planning to make a full version of the CP admin interface available over the next few months, releasing additional features in increments.
