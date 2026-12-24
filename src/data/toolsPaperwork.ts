import type { ToolInfo } from "./tools";

const UPDATED = "2026-12-23";

export const PAPERWORK_TOOLS: ToolInfo[] = [
  {
    slug: "salary-slip-generator",
    name: "Salary Slip Generator",
    title: "Salary Slip Generator: Form V Wage Slip PDF",
    description:
      "Make a salary slip with the details of Form V, the wage slip format in the 2026 wage rules. Absent days, PF, ESI and professional tax. Free PDF.",
    category: "business",
    summary: "Make a wage slip with the Form V details and save it as a PDF.",
    intro:
      "For employers: fill in the wages and deductions and save a clean salary slip as a PDF. It covers every detail of Form V, the wage slip format in the 2026 rules.",
    updated: UPDATED,
    guide: `
## A wage slip is now compulsory

Almost every employer in India has to give a wage slip, on or before the day the wages are paid. A small shop with two helpers is not exempt. The only exception in section 50 of the Code on Wages is for up to five people employed for farm or household work, and even then you must be able to prove that you paid.

- **Maharashtra:** rule 41 of the Maharashtra Wage Rules, 2026, in force since 5 November 2026, asks for a wage slip in **Form V**, on paper or electronically.
- **Central rules:** rule 52 of the central wage rules, notified on 8 May 2026, says the same for employers under the central government. Other states publish their own rules, so check yours.

A PDF on WhatsApp or by email counts, because the rules allow an electronic slip.

## What Form V contains

This is the list in the Maharashtra Gazette. The generator has a place for each of them:

| No. | Detail |
| --- | --- |
| Top | Date of issue, name and address of the establishment, period |
| 1–3 | Employee's name, father's, mother's or spouse's name, designation |
| 4–5 | UAN and bank account number |
| 6 | Wage period |
| 7 | Rate of wages: basic, DA and allowances |
| 8 | Attendance, or units of work done |
| 9 | Overtime wages |
| 10 | Gross wages |
| 11 | Deductions: PF, ESI and others |
| 12 | Net wages paid |
| End | Signature of the employer or pay-in-charge |

The form says that the signature is needed when the register is kept on paper.

## How absent days are counted

Enter the wages for a full month. The generator then pays for the paid days only:

**Earned = monthly rate × paid days ÷ days counted**

**Example:** basic pay of ₹15,000, a month of 30 days and 28 paid days gives ₹15,000 × 28 ÷ 30 = ₹14,000. Each line is rounded to a whole rupee. Overtime and bonus are added in full.

Paid days are the days worked plus paid leave and paid weekly offs. If your contract counts 26 working days in a month, change "Days counted" to 26.

## Usual deductions

The generator does not decide the deductions for you, because they depend on your registration and on the employee. These are the common ones in December 2026:

| Deduction | Employee's part | Applies to |
| --- | --- | --- |
| PF | 12% of PF wages | PF wages up to ₹25,000 a month since 17 September 2026. The limit was ₹15,000 before |
| ESI | 0.75% of ESI wages | Wages up to ₹21,000 a month |
| Professional tax, Maharashtra | ₹200 a month, ₹300 in February | Men above ₹10,000 and women above ₹25,000 a month |
| Professional tax, Maharashtra | ₹175 a month | Men from ₹7,501 to ₹10,000 |
| Income tax (TDS) | Depends on yearly income | Higher salaries |

Since November 2025 "wages" has one legal meaning for PF and ESI. It is mainly basic pay plus DA. If HRA and similar allowances are more than half of the total, the part above half is counted as wages too. Ask your accountant to fix the numbers once, then use them every month. The employer's own share of PF and ESI is never taken from the wages.

## The 50% limit

Deductions may not take more than half of the wages in one month. If an advance is bigger than that, the rest moves to the next months. The generator warns you when a slip goes over the limit.

## Records to keep

The slip is only one part. Maharashtra also asks for an employee register (Form I), a wage register (Form IV) and an attendance register (Form IX), kept for five years after the last entry. They can be electronic. Our guide to the [wage slip format](/blog/wage-slip-format-form-v-2026) has a filled Form V, the payment dates and the fines.

Sources: [Maharashtra Wage Rules, 2026 (PDF, Labour Department)](https://labour.maharashtra.gov.in/sites/default/files/2026-11/maharashtra-wage-rules-2026-final.pdf), rules 11, 40 and 41 and Form V, and the [Code on Wages, 2019 (India Code)](https://www.indiacode.nic.in/bitstream/123456789/15793/1/aA2019-29.pdf), section 50. This page is general information and not legal advice.
`,
    faqs: [
      {
        question: "Is a salary slip compulsory for a small shop?",
        answer:
          "Yes. The rules give no minimum number of employees for a shop. The slip has to be given on or before the day the wages are paid.",
      },
      {
        question: "Can I send the salary slip on WhatsApp?",
        answer:
          "Yes. The rules allow an electronic slip. Save it as a PDF and send it. Show only the last 4 digits of the bank account when you do.",
      },
      {
        question: "Do you store the salary details?",
        answer:
          "No. The slip is made in your browser and is not sent to us. If you tick the box, the business name and address are remembered in your own browser. Employee details are not.",
      },
      {
        question: "I am an employee. Can I make my own salary slip here?",
        answer:
          "Only your employer can issue a salary slip. If you did not get one, ask for it in writing, because the law obliges the employer to give it. Showing a slip you made yourself to a bank or an embassy is fraud.",
      },
      {
        question: "Does a slip in cash payment need the bank account?",
        answer:
          "Leave the box empty if the wages were paid in cash. Empty lines do not appear on the slip.",
      },
    ],
    related: ["amount-in-words", "gst-invoice-generator", "purchase-order-generator", "delivery-challan-generator"],
    services: [
      { label: "Payroll and Attendance Software", path: "/services/custom-software-development" },
      { label: "Business Automation", path: "/services/business-automation" },
    ],
  },
  {
    slug: "delivery-challan-generator",
    name: "Delivery Challan Generator",
    title: "Delivery Challan Format: Free PDF Generator",
    description:
      "Make a delivery challan in the format of GST rule 55, for job work, approval, branch transfer or repair. Prints all three marked copies. Free PDF.",
    category: "business",
    summary: "Delivery challan under GST rule 55, printed in three marked copies.",
    intro:
      "Send goods for job work, on approval, to a branch or for repair with a proper challan. The three copies that GST rules ask for are marked and printed for you.",
    updated: UPDATED,
    guide: `
## When do you use a delivery challan?

Goods that leave your shop need a document. If it is a sale, that is a tax invoice. A delivery challan is for the cases where there is no sale yet, or no invoice yet:

- **Job work**, for example cloth sent for stitching or metal sent for coating
- **Goods on approval**, which the customer may return
- **Moving stock** to your own branch or godown under the same GSTIN
- **Exhibitions and demonstrations**
- **Repairs and returns**
- **A sale where the invoice could not be made** before the goods left. The tax invoice must then follow after delivery

## What the challan must contain

Rule 55 of the CGST Rules lists these details:

| Detail | Notes |
| --- | --- |
| Date and number | In series, at most 16 characters |
| Sender (consignor) | Name, address and GSTIN if registered |
| Receiver (consignee) | Name, address and GSTIN or UIN if registered |
| HSN code and description | For each item |
| Quantity | Provisional if the exact quantity is not known |
| Taxable value | Also when nothing is sold |
| Tax rate and amount | **Only** when the goods are going to a buyer |
| Place of supply | When the goods go to another state |
| Signature | |

The generator follows this. It adds GST only when you choose "Sale, tax invoice to follow", and shows the place of supply when the two states differ.

## Three copies

| Copy | Marked as |
| --- | --- |
| First | Original for consignee |
| Second | Duplicate for transporter |
| Third | Triplicate for consignor |

Press **Print or save as PDF** once and you get all three as separate pages.

## Dates to remember

- **Job work:** inputs must come back within 1 year and capital goods within 3 years. After that the law treats them as sold on the day you sent them.
- **Goods on approval:** make the invoice when the customer accepts the goods, and at the latest 6 months after you sent them.

## E-way bill

A challan does not replace an e-way bill. One is normally needed when goods worth more than ₹50,000 go to another state. For a journey inside Maharashtra the limit is ₹1,00,000. Some goods and some job work have their own rules, so check on the [e-way bill portal](https://ewaybillgst.gov.in/). Write the number on the challan and the driver has everything on one page.

## Not registered under GST?

You can still use a challan as proof of delivery. Leave the GSTIN and the values empty and it shows only the items and quantities, with a line for the receiver's signature.

Source: [Rule 55 of the CGST Rules (CBIC)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule55_v1.00.html). This page is general information and not tax advice.
`,
    faqs: [
      {
        question: "Is a delivery challan the same as an invoice?",
        answer:
          "No. An invoice records a sale and asks for payment. A challan only records that goods were moved. The buyer cannot claim input tax credit on a challan.",
      },
      {
        question: "Does a delivery challan need GST?",
        answer:
          "Tax is shown only when the goods are on their way to a buyer. For job work, approval, repair or a move between your own branches under one GSTIN, show the value without tax.",
      },
      {
        question: "Can I use one challan for many trips?",
        answer:
          "Make one challan for each vehicle and trip. If one machine travels in parts, rule 55 asks for the full invoice before the first trip and a challan for each later one.",
      },
      {
        question: "What number should the challan have?",
        answer:
          "Any series of your own, such as DC-001, with at most 16 characters. Keep it separate from your invoice numbers.",
      },
    ],
    related: ["gst-invoice-generator", "purchase-order-generator", "brass-calculator", "quotation-maker"],
    services: [
      { label: "Billing and Stock Software", path: "/services/custom-software-development" },
      { label: "Business Automation", path: "/services/business-automation" },
    ],
  },
  {
    slug: "purchase-order-generator",
    name: "Purchase Order Generator",
    title: "Purchase Order Format: Free PO Generator PDF",
    description:
      "Make a purchase order with items, HSN codes, GST, delivery date and payment terms, and save it as a PDF. Free, no sign-up and no watermark.",
    category: "business",
    summary: "Purchase order with GST, delivery date and payment terms as a PDF.",
    intro:
      "Put your order in writing before the supplier starts. Add the items, the delivery date and the payment terms, and save the order as a PDF.",
    updated: UPDATED,
    guide: `
## Why write a purchase order?

Most fights with a supplier are about something that was only said on the phone: the rate, the quantity or the date. A purchase order (PO) puts it in writing before the work starts. Once the supplier accepts it, both sides have an agreement they can point to.

GST law does not ask for a purchase order. It is there to protect you.

## What to put in it

| Part | Tip |
| --- | --- |
| PO number and date | Ask the supplier to write the number on the invoice and the challan |
| Your name, address and GSTIN | The invoice must carry the right GSTIN, or you cannot claim the tax |
| Supplier's name, address and GSTIN | Check it with the [GST number validator](/tools/gst-number-validator) |
| Items | Size, brand, grade, colour. "Tiles" is not enough |
| Quantity, unit and rate | Say if the rate is per piece, kg, box or brass |
| GST | The total should show what you really pay |
| Delivery date and address | The site, if it is not your office |
| Payment terms | Advance, balance and number of days |

## How GST is worked out here

The supplier charges GST, so the tax depends on the **supplier's** GSTIN. If you leave it empty, no tax is added. If the supplier's state is different from yours, the order shows IGST and not CGST and SGST.

## Payment terms that keep you out of trouble

If your supplier is registered as a micro or small enterprise (Udyam), the MSMED Act limits how long you may take to pay: up to 45 days when you agreed on it in writing, and 15 days when you did not. After that, interest is due. Do not write 60 or 90 days for such a supplier.

## From order to payment

1. **Send the PO** and wait for a written "accepted". A WhatsApp reply is useful proof.
2. **Goods arrive with a challan or invoice.** Count them against the PO before you sign.
3. **The invoice comes in.** Compare the rate, the quantity and the GSTIN with the PO.
4. **Pay**, and write the PO number in the payment note.

If something changes, send a new PO with the same number and "Rev 1" behind it. Do not change the old one.
`,
    faqs: [
      {
        question: "Is a purchase order legally binding?",
        answer:
          "A purchase order is an offer. It becomes an agreement when the supplier accepts it, in writing or by starting to deliver. For large amounts, let a lawyer check the terms.",
      },
      {
        question: "What is the difference between a purchase order and an invoice?",
        answer:
          "The buyer sends the purchase order before the goods are delivered. The seller sends the invoice to ask for the money.",
      },
      {
        question: "Can I send the PO on WhatsApp?",
        answer:
          "Yes. Save it as a PDF and send it. Ask the supplier to answer with the PO number and the word accepted.",
      },
      {
        question: "Does the purchase order need a stamp?",
        answer:
          "No law asks for a rubber stamp. A name and a signature are enough, and many suppliers accept a PDF sent from your business number or email.",
      },
    ],
    related: ["quotation-maker", "delivery-challan-generator", "gst-invoice-generator", "gst-number-validator"],
    services: [
      { label: "Purchase and Stock Software", path: "/services/custom-software-development" },
      { label: "Business Automation", path: "/services/business-automation" },
    ],
  },
  {
    slug: "google-review-qr-code-generator",
    name: "Google Review QR Code Generator",
    title: "Google Review QR Code Generator (Free Poster)",
    description:
      "Turn your Google review link into a printable QR code poster in English, Marathi or Hindi, with a ready WhatsApp message. Free and without sign-up.",
    category: "business",
    summary: "Printable review QR code and WhatsApp message in three languages.",
    intro:
      "Paste your Google review link and get a QR code for your counter, with the text in English, Marathi or Hindi, and a message to send on WhatsApp.",
    updated: UPDATED,
    guide: `
## Get your review link

1. Sign in to the Google account that manages your shop and open your Business Profile.
2. Select **Read reviews**, then **Get more reviews**.
3. Select **Copy** and paste the link here.

Google also makes a plain QR code on that screen, but only in a computer browser. This page adds what a shop needs around it: your name, a short instruction in the customer's language and a message for WhatsApp.

**No Business Profile yet?** It is free. Create one at [google.com/business](https://www.google.com/business/). A shop without one hardly appears on Google Maps.

You can also paste a **Place ID**, which starts with ChIJ. Google's [Place ID page](https://developers.google.com/maps/documentation/places/web-service/place-id) has a finder for it.

## Where the code works best

- **At the counter**, where the customer waits for the bill
- **On the bill** or the delivery box
- **On the table** in a restaurant, next to the menu
- **At the exit** of a clinic, a salon or a garage
- **On WhatsApp**, a few hours after the work is done

Print it at least 3 × 3 cm, and larger if people scan from more than an arm's length. Scan it with two phones before you print a hundred copies.

## What Google does not allow

- **No gift for a review.** Google calls discounts, free items or money for a review fake engagement, and forbids it. This also covers asking someone to change or remove a bad review for a benefit.
- **Only real experiences.** Do not write reviews for yourself, and do not buy them.
- **Do not ask only the happy ones.** Ask every customer in the same way.

Google can remove reviews and restrict the profile when it finds these.

## How to get more answers

Ask in person, right after good service: "If you have a minute, please write on Google how it was." Then point to the code. A name and a face work better than any poster.

Reply to every review, also to the bad ones. Say sorry for the problem, offer to solve it and give a phone number. Future customers read your reply more closely than the complaint.

Source: [Google Business Profile Help, link or QR code to request reviews](https://support.google.com/business/answer/16816815?hl=en).
`,
    faqs: [
      {
        question: "Is the QR code free, and does it expire?",
        answer:
          "It is free and has no expiry date. The code contains your own Google link and does not pass through our website. It stops working only if Google changes or removes your profile.",
      },
      {
        question: "Can I give 10% off for a Google review?",
        answer:
          "No. Google forbids any reward for a review. You can give a discount to everyone, but it must not depend on a review.",
      },
      {
        question: "Does the customer need a Google account?",
        answer:
          "Yes. A review is written with a Google account. Most Android phones are already signed in to one.",
      },
      {
        question: "Can I see who scanned the code?",
        answer:
          "No. The code leads straight to Google and we do not track it. Watch the number of new reviews in your Business Profile.",
      },
    ],
    related: ["whatsapp-link-generator", "upi-qr-code-generator", "utm-link-builder", "barcode-generator"],
    services: [
      { label: "SEO and Google Business Profile", path: "/services/seo-optimization" },
      { label: "Marathi Website and WhatsApp Setup", path: "/mr/website-whatsapp" },
    ],
  },
];
