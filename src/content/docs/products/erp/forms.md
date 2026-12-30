---
title: Forms
description: Build a form, share it or put it on your website, and turn responses into leads.
sidebar:
  order: 7
---

A form is a public page where anyone can answer your questions, with no login needed. Use one for enquiries, bookings, orders or feedback.

## Build a form

Under **Forms**, choose **New form**. It starts as a contact form, which you can change. Add, copy, remove and reorder questions, and choose which are required.

| Kind of question | Use it for |
|---|---|
| **Short text**, **Long text** | Names, messages |
| **Email**, **Phone**, **Website address** | Contact details |
| **Number**, **Date** | Quantities, preferred days |
| **Dropdown**, **Choose one**, **Choose several** | A list of options |
| **Single checkbox** | Agreeing to something |

You can also add headings and blocks of text. Visitors can't upload files.

## Share it

Open the form and look under **Share it**:

- **Link:** send it to people or link to it.
- **Put it on your website:** paste the code where the form should appear.
- **Your own HTML form:** keep your own design and send its answers here.

If you change a form's web address, old links and embeds stop working.

## Turn responses into leads

Switch on **Create a lead from each response**. For each question, **Save on the lead as** decides where the answer goes. Everything else goes into the lead's notes. A response needs a name, email or phone to become a lead.

New leads appear on your [pipeline](/products/erp/leads-and-pipeline/) and can start an [email sequence](/products/erp/email-sequences/).

## Choose what happens after sending

- Show your own message, or send visitors to your own page.
- Email each response to addresses you choose. If you leave this empty, the owner and managers get it.
- Send the visitor an automatic reply with a copy of their answers. This needs an **Email** question on the form.

You can close a form and reopen it later, with your own message for late visitors.

## Read the responses

**Form Responses** lists the answers from all your forms. Search them or show only unread ones. To download a form's responses as a CSV file, open that form.

Responses that look like they came from a bot go to the spam folder. Open one and choose **Not spam** to rescue it. Spam is deleted after 30 days.

Your plan may also set how long responses are kept, after which they are deleted. Export any you want to keep.

If your plan has a monthly limit, responses over it are saved but locked until you move to a larger plan. At twice the limit, visitors are told the form isn't accepting responses. Forms that create leads aren't limited.

## Send responses to another system

Add a **webhook address** and each response is posted there as JSON. The `X-SherDore-Signature` header holds `sha256=` followed by the HMAC-SHA256 of the request body, made with the signing secret shown on the form. The **webhook log** shows what was sent, and lets you send a failed one again.

## Measure it

The **Form Analytics** [report](/products/erp/reports/) shows how your forms are doing.

## Who can manage forms

Owners and managers.
