import { LAND_TOOLS } from "./toolsLand";
import { PAPERWORK_TOOLS } from "./toolsPaperwork";

export type ToolCategory = "business" | "land" | "developer";

export interface ToolInfo {
  slug: string;
  /** Page heading */
  name: string;
  /** Title tag, before " | dieVekter" */
  title: string;
  description: string;
  category: ToolCategory;
  /** One line for the tools hub and related links */
  summary: string;
  /** One or two sentences under the page heading */
  intro: string;
  /** Written guide in the same markdown subset as blog articles */
  guide: string;
  faqs: { question: string; answer: string }[];
  related: string[];
  services: { label: string; path: string }[];
  updated: string;
  /**
   * Google ads load on the page unless this is false. Keep it false where people paste secrets,
   * because an ad script can read anything on the page.
   */
  ads?: false;
}

const UPDATED = "2026-12-23";

export const TOOLS: ToolInfo[] = [
  ...PAPERWORK_TOOLS,
  ...LAND_TOOLS,
  {
    slug: "gst-calculator",
    name: "GST Calculator",
    title: "GST Calculator: Add or Remove GST",
    description:
      "Add GST to a price or remove it from a total. Shows CGST, SGST and IGST for 5%, 18%, 40% or any other rate. Free, with no sign-up.",
    category: "business",
    summary: "Add or remove GST and see the CGST, SGST and IGST split.",
    intro:
      "Add GST to a price, or find the tax hidden inside a total. The split into CGST and SGST, or IGST, updates as you type.",
    updated: UPDATED,
    guide: `
## How to use the calculator

1. Choose **Add GST** if your price does not include tax yet. Choose **Remove GST** if you only know the final amount.
2. Type the price and pick a rate. You can type any rate, not only the ones on the buttons.
3. Say whether the buyer is in your state or in another state. This decides which taxes appear on the bill.

## The formulas

**Adding GST:** tax = price × rate ÷ 100. A ₹1,000 item at 18% has ₹180 of tax and sells for ₹1,180.

**Removing GST:** price before tax = total × 100 ÷ (100 + rate). A ₹1,180 bill at 18% contains ₹1,180 × 100 ÷ 118 = ₹1,000 of goods and ₹180 of tax.

The common mistake is to take 18% of the final amount. 18% of ₹1,180 is ₹212.40, which is ₹32.40 too much, because the 18% applies to the price before tax and not to the total.

## Which GST rate applies?

Since 22 September 2025 most goods and services fall under two main rates, 5% and 18%. A 40% rate applies to a short list of luxury and harmful goods. The older 12% and 28% slabs were removed for almost everything.

| Rate | Typically applies to |
| --- | --- |
| 0% | Items that are exempt or taxed at nil |
| 3% | Gold and silver |
| 5% | Many daily essentials |
| 18% | Most other goods and services |
| 40% | A short list of luxury and harmful goods |

The exact rate depends on the HSN or SAC code of what you sell. Check the code before you print a price list, because two similar products can fall under different rates.

## CGST and SGST, or IGST?

- **Same state:** the tax is split into two equal halves, CGST for the centre and SGST for the state. At 18% that is 9% + 9%.
- **Different state:** one tax, IGST, is charged at the full rate.

The customer pays the same total in both cases. What decides it is the place of supply, which is usually where the goods are delivered or where a registered customer is based.

## Rounding

Tax is worked out to the paisa. When the tax is split in two, this calculator keeps CGST and SGST equal, so an amount can differ by one paisa from a calculator that rounds only the total. Many shops then round the final bill to the nearest rupee and show the difference as "round off".

Need a complete bill? The [GST invoice generator](/tools/gst-invoice-generator) does the same calculation for many items and makes a PDF.
`,
    faqs: [
      {
        question: "How do I calculate GST from a total that already includes it?",
        answer:
          "Multiply the total by 100 and divide by 100 plus the rate. For ₹1,180 at 18%, that is 1,180 × 100 ÷ 118 = ₹1,000 before tax, so the GST is ₹180. Choose Remove GST in the calculator to do this for you.",
      },
      {
        question: "Is GST calculated before or after a discount?",
        answer:
          "GST is charged on the price after the discount, as long as the discount is shown on the invoice. If you give ₹100 off a ₹1,000 item, the tax applies to ₹900.",
      },
      {
        question: "Are the 12% and 28% rates still used?",
        answer:
          "They were removed for most items from 22 September 2025. You may still need them for corrections to older invoices, so the calculator accepts any rate you type.",
      },
    ],
    related: ["gst-invoice-generator", "gst-number-validator", "profit-margin-calculator", "purchase-order-generator"],
    services: [
      { label: "Billing and Stock Software", path: "/services/custom-software-development" },
      { label: "E-commerce Stores", path: "/services/ecommerce-development" },
    ],
  },
  {
    slug: "gst-invoice-generator",
    name: "GST Invoice Generator",
    title: "Free GST Invoice Generator (PDF)",
    description:
      "Make a GST invoice with HSN codes, CGST, SGST or IGST, amount in words and a UPI QR code. Print it or save it as a PDF. No sign-up or watermark.",
    category: "business",
    summary: "Create a tax invoice with a UPI QR code and save it as a PDF.",
    intro:
      "Fill in your details, add the items and save a clean invoice as a PDF. There is no sign-up, no watermark and no limit.",
    updated: UPDATED,
    guide: `
## How to make an invoice

1. Enter your business name and address. If you have a GSTIN, add it and your state is filled in for you. If you are not registered, leave it empty and no tax is added.
2. Enter the customer. For a business customer, add their GSTIN so they can claim input tax credit.
3. Add each item with its HSN or SAC code, quantity, rate and GST percentage.
4. Check the preview, then press **Print or save as PDF** and choose **Save as PDF** in the print window.

If the customer's state is different from yours, the invoice switches to IGST by itself. Add your UPI ID and it also prints a QR code with the exact amount.

## What a GST invoice must contain

Rule 46 of the CGST Rules lists the required details. This is the part most small businesses need:

| Detail | Notes |
| --- | --- |
| Your name, address and GSTIN | Exactly as on your registration |
| Invoice number | Up to 16 characters, in sequence, not repeated in the same financial year |
| Date | The date you issue the invoice |
| Customer's name, address and GSTIN | The GSTIN only if the customer is registered |
| HSN or SAC code | 4 digits up to ₹5 crore turnover, 6 digits above it |
| Description, quantity and unit | The unit for goods |
| Taxable value | After any discount |
| Rate and amount of tax | CGST and SGST, or IGST, shown separately |
| Place of supply | With the state name, for sales to another state |
| Reverse charge | Whether the buyer has to pay the tax |
| Signature | Yours or that of someone you authorise |

For a sale of ₹50,000 or more to an unregistered customer, you also need their address, the delivery address, and the state with its code.

## Choosing an invoice number

The number may contain letters, digits, a hyphen and a slash, and nothing else. A simple pattern such as \`26-27/001\` works well. It shows the financial year, sorts correctly, and lets you restart from 001 each April without repeating a number.

## When this tool is not enough

- **E-invoicing:** businesses above the notified turnover, ₹5 crore at the time of writing, must register their B2B invoices on the government portal and print the QR code it returns. This page does not do that.
- **Composition scheme or exempt goods:** you issue a bill of supply instead of a tax invoice, and you do not charge GST on it.
- **Exports:** the invoice needs an extra declaration about how IGST is handled.
- **Many invoices a day:** software that keeps numbering, stock and customer balances in one place saves more time than any form. Our guide on [billing software and spreadsheets](/blog/retail-billing-stock-control-software-vs-spreadsheets) explains when to switch.

For the full rules in plain language, read our [GST invoice format guide](/blog/gst-invoice-format-rules-india).

## Your data

The invoice is made in your browser. The details you type are not sent to dieVekter. If you tick **Remember my business details**, they are saved only in this browser, and unticking the box deletes them. Invoices are not stored, so keep a copy of every PDF.
`,
    faqs: [
      {
        question: "Can I make an invoice without a GST number?",
        answer:
          "Yes. Leave the GSTIN field empty. The document is then titled Invoice instead of Tax Invoice and no GST is added, because only a registered business may charge GST.",
      },
      {
        question: "Does this tool save my invoices?",
        answer:
          "No. Save each invoice as a PDF and keep it, because it cannot be opened again from this page. Your own business details can be remembered in your browser if you tick the box.",
      },
      {
        question: "Can I use a printed invoice without a signature?",
        answer:
          "Rule 46 asks for a signature or digital signature of the supplier or an authorised person. It is not needed on an electronic invoice issued under the Information Technology Act. On a printed copy, sign above the Authorised signatory line.",
      },
    ],
    related: ["quotation-maker", "delivery-challan-generator", "gst-calculator", "upi-qr-code-generator"],
    services: [
      { label: "Custom Billing Software", path: "/services/custom-software-development" },
      { label: "Business Automation", path: "/services/business-automation" },
    ],
  },
  {
    slug: "quotation-maker",
    name: "Quotation Maker",
    title: "Free Quotation Maker (PDF Format)",
    description:
      "Make a professional quotation with GST, a validity date and your terms, then save it as a PDF. Free, with no watermark and no sign-up.",
    category: "business",
    summary: "Make a price quotation with GST and terms, ready to send as a PDF.",
    intro:
      "Prepare a clear price quotation for a customer and save it as a PDF you can send on WhatsApp or by email.",
    updated: UPDATED,
    guide: `
## What to put in a quotation

A good quotation answers the customer's questions before they ask. Include these seven things:

- **Your name and contact details**, so the document makes sense when it is forwarded.
- **A number and a date.** You will need both when the customer says "about the quote you sent".
- **A validity date.** Material prices move. Fifteen days is a common choice for goods, and 30 days for services.
- **What is included**, line by line, with quantity and rate.
- **What is not included**, such as transport, installation or taxes.
- **Payment terms**, for example 50% in advance and the balance on delivery.
- **Delivery time**, counted from the advance payment and not from the date of the quotation.

Put the last three in the **Notes or terms** box.

## Show GST clearly

Customers compare totals. If one supplier quotes ₹1,00,000 "plus GST" and another quotes ₹1,10,000 "all inclusive", the second one is cheaper at an 18% rate, but it does not look that way. When you enter your GSTIN, this tool shows the price, the tax and the final amount, so nobody is surprised by the bill.

## An example of payment and delivery terms

> 50% advance with the order, balance before dispatch. Delivery within 10 working days of the advance. Transport and unloading are extra. Prices are valid until the date shown above.

Change the numbers to match how you really work. Short terms that you follow are better than long terms that you ignore.

## Quotation, estimate, proforma and invoice

| Document | When you send it | What it means |
| --- | --- | --- |
| Estimate | Early, before details are fixed | A rough figure that may change |
| Quotation | When the scope is clear | A fixed price until the validity date |
| Proforma invoice | After the customer agrees | A preview of the bill, often used to request an advance |
| Tax invoice | When you supply | The legal bill, which the customer uses for input tax credit |

A quotation is not a tax invoice. It does not create a GST liability and the customer cannot claim credit from it. When the order is confirmed, use the [GST invoice generator](/tools/gst-invoice-generator) to make the bill.

## Follow up while it is fresh

Send the PDF with a short message, and ask one question that is easy to answer, such as "Shall I book your delivery for Monday?" A follow-up after two or three days is normal. If you send many quotations, a small [CRM with WhatsApp reminders](/blog/whatsapp-crm-lead-automation-growing-indian-businesses) makes sure none of them is forgotten.
`,
    faqs: [
      {
        question: "Is a quotation legally binding?",
        answer:
          "A quotation is normally an offer. Once the customer accepts it in the stated period, both sides are usually expected to keep to it. Add a validity date and clear terms. For a large contract, ask a lawyer.",
      },
      {
        question: "Can I make a quotation without GST?",
        answer:
          "Yes. Leave the GSTIN field empty and the tool leaves out all tax columns.",
      },
      {
        question: "In which format should I send a quotation?",
        answer:
          "PDF is the safest choice. It looks the same on every phone and cannot be changed by accident. Press Print or save as PDF, then choose Save as PDF.",
      },
    ],
    related: ["gst-invoice-generator", "purchase-order-generator", "profit-margin-calculator", "whatsapp-link-generator"],
    services: [
      { label: "CRM Automation", path: "/services/crm-automation" },
      { label: "Custom Software", path: "/services/custom-software-development" },
    ],
  },
  {
    slug: "upi-qr-code-generator",
    name: "UPI QR Code Generator",
    title: "UPI QR Code Generator with Amount",
    description:
      "Create a free UPI QR code for your shop, with a fixed amount and note if you like. Works with Google Pay, PhonePe, Paytm and other UPI apps.",
    category: "business",
    summary: "Make a printable UPI QR code, with or without a fixed amount.",
    intro:
      "Turn your UPI ID into a QR code that any UPI app can scan. Add a fixed amount and a note, then download it for printing.",
    updated: UPDATED,
    guide: `
## How to make your QR code

1. Type your UPI ID. You can find it in the profile section of your UPI app. It looks like \`yourname@okhdfcbank\`.
2. Type the name the customer should see.
3. Add an amount if the QR code is for one bill. Leave it empty for a counter QR code, so that each customer types their own amount.
4. **Scan it with your own phone and pay ₹1 before you print it.** A small spelling mistake can send money to someone else.
5. Download the PNG and print it. At 1,000 pixels wide, it stays sharp on an A4 page.

## What is inside a UPI QR code

The code holds a short payment link. For example:

\`upi://pay?pa=yourshop@okaxis&pn=Your%20Shop&am=499.00&cu=INR&tn=Bill%20112\`

| Part | Meaning |
| --- | --- |
| pa | The UPI ID that receives the money |
| pn | The name shown to the customer |
| am | The amount in rupees. Without it, the customer types the amount |
| cu | The currency, always INR |
| tn | A note, such as a bill number |

The QR code never expires, because it only contains this text. It keeps working for as long as your UPI ID is active.

## Personal UPI ID or merchant account?

A personal UPI ID is enough to start a small shop. A merchant account from your bank or payment app gives you more: a sound box, a list of settlements, and automatic matching of a payment to an order.

If you sell on a website, do not rely on a static QR code and screenshots. Screenshots are easy to fake, and someone has to check every payment by hand. A payment gateway tells your website when the money has arrived. See what that costs with the [payment gateway charges calculator](/tools/payment-gateway-charges-calculator).

## Keep your QR code safe

- **Check your printed code every day.** Fraudsters paste their own sticker over a shop's code.
- **Confirm the payment in your own app** or on your sound box. Do not trust the customer's screen.
- **You never need to scan a code or enter a PIN to receive money.** Anyone who says so is trying to take money from you.
`,
    faqs: [
      {
        question: "Is this UPI QR code free to use?",
        answer:
          "Yes. The code is made in your browser and there is no charge, watermark or expiry. Payments go directly from the customer's bank to yours, and dieVekter is not involved.",
      },
      {
        question: "Which apps can scan it?",
        answer:
          "Any UPI app, including Google Pay, PhonePe, Paytm, BHIM and bank apps, because it uses the standard UPI link format.",
      },
      {
        question: "Can the customer change the amount?",
        answer:
          "Most apps lock the amount when it is part of the code, but this is up to each app. Always check the amount you received.",
      },
      {
        question: "Do you store my UPI ID?",
        answer: "No. The UPI ID stays in your browser and is not sent to our server.",
      },
    ],
    related: ["payment-gateway-charges-calculator", "gst-invoice-generator", "google-review-qr-code-generator", "whatsapp-link-generator"],
    services: [
      { label: "Online Stores with UPI Checkout", path: "/services/ecommerce-development" },
      { label: "Website Development", path: "/services/website-development" },
    ],
  },
  {
    slug: "whatsapp-link-generator",
    name: "WhatsApp Link Generator",
    title: "WhatsApp Link & QR Code Generator",
    description:
      "Create a wa.me link with a ready-made message, plus a QR code for your shop, poster or visiting card. Free, with no sign-up.",
    category: "business",
    summary: "Make a click-to-chat link and QR code with a ready-made message.",
    intro:
      "Let customers start a WhatsApp chat with one tap, without saving your number. You get a link and a QR code.",
    updated: UPDATED,
    guide: `
## How a WhatsApp link works

WhatsApp has an official "click to chat" link: \`https://wa.me/\` followed by your number. When someone opens it, WhatsApp starts a chat with you. They do not need to save your number first.

The number must be in full international format, without a plus sign, spaces, brackets or a zero at the start. The Indian number 098765 43210 becomes \`https://wa.me/919876543210\`. The generator fixes this for you.

You can also add a message. It appears in the customer's text box, and they press send. Nothing is sent without them.

## Write a message that helps you reply

An empty chat makes the customer think about what to write. A good message also tells you where they came from.

| Where you use it | Message |
| --- | --- |
| Instagram profile | Hi, I found you on Instagram. Please send me your price list. |
| Product page | Hi, I am interested in the blue cotton kurta (code K-204). |
| Clinic poster | I would like to book an appointment. |
| Restaurant table | Please send me today's menu. |

Write it in the language your customers use. Hindi, Marathi and emoji all work in the link.

## Where to put the link

- **Instagram and Facebook profile**, as the main link or button.
- **Google Business Profile**, for people who find you on Maps.
- **Your website**, as a button on every page, especially on phones.
- **Email signature and visiting card.** Use the QR code on anything printed.

To see which place brings the most chats, send people to a page on your site first and tag that link with the [UTM builder](/tools/utm-link-builder).

## When a link is no longer enough

A link opens a normal chat, and a person must answer. That works well up to a few dozen chats a day. After that, messages get missed. The next steps are quick replies and labels in the free WhatsApp Business app, and then the WhatsApp Business Platform (API), which lets several people share one number and sends automatic replies.

The API is paid per message. Our [WhatsApp API pricing guide for India](/blog/whatsapp-business-api-pricing-india) explains the rates, and the [cost calculator](/tools/whatsapp-api-cost-calculator) estimates your monthly bill.
`,
    faqs: [
      {
        question: "Does the link work without saving the number?",
        answer:
          "Yes, that is its main purpose. The chat opens in WhatsApp on a phone, or in WhatsApp Web or the desktop app on a computer.",
      },
      {
        question: "Can I use it with a normal WhatsApp account?",
        answer:
          "Yes. It works with WhatsApp Messenger, the WhatsApp Business app and the WhatsApp Business Platform.",
      },
      {
        question: "Can I make a link without a phone number?",
        answer:
          "Yes. https://wa.me/?text= followed by your message lets people choose who to send it to. This is useful for a Share on WhatsApp button.",
      },
      {
        question: "Does the QR code expire?",
        answer:
          "No. It contains only the link, so it works for as long as your number is on WhatsApp.",
      },
    ],
    related: ["whatsapp-api-cost-calculator", "google-review-qr-code-generator", "upi-qr-code-generator", "utm-link-builder"],
    services: [
      { label: "WhatsApp and CRM Automation", path: "/services/crm-automation" },
      { label: "AI Chatbots", path: "/services/ai-chatbots" },
    ],
  },
  {
    slug: "whatsapp-api-cost-calculator",
    name: "WhatsApp API Cost Calculator (India)",
    title: "WhatsApp API Cost Calculator India",
    description:
      "Estimate your monthly WhatsApp Business API bill in rupees, using Meta's India rates for marketing, utility, authentication and service messages.",
    category: "business",
    summary: "Estimate a monthly WhatsApp Business API bill with Meta's India rates.",
    intro:
      "Enter how many messages you expect to send each month and see what Meta charges for them in India.",
    updated: UPDATED,
    guide: `
## Meta's rates for messages to India

Meta charges for each message it delivers. The rate depends on the type of message and the country of the person who receives it. These are the list rates in rupees for people in India, read on Meta's own rate calculator on 23 December 2026:

| Type | Rate per message | Example |
| --- | --- | --- |
| Marketing | ₹0.8631 | Festival offer, new product, abandoned cart |
| Utility | ₹0.1150 | Order confirmation, delivery update, payment reminder |
| Authentication | ₹0.1150 | One-time password |
| Service | ₹0.1150 after the first 1,000 a month | Your reply to a customer's question |

Meta has said that its rupee rates for messages to India do not change on 1 January 2027. It can change rates four times a year, on the first day of January, April, July and October.

## What is free

- **Messages from customers to you** are always free.
- **The first 1,000 service messages each month** are free for each phone number. Unused ones do not carry over.
- **Replies after a click-to-WhatsApp ad:** when a customer writes to you from such an ad on their phone and you answer in 24 hours, your messages are free for up to 7 days.

## What this calculator does not include

- **Your provider's fee.** Most businesses use a provider for the inbox, templates and automation. Some charge a monthly fee, some add an amount to every message, and some do both.
- **GST and other taxes.**
- **Volume discounts.** Utility and authentication messages become cheaper at very high volumes. The first utility discount in India starts above 2.5 crore messages a month, and the first authentication discount above 7.5 lakh.
- **Messages to other countries**, which have their own rates.

## How to spend less

Marketing messages cost about seven and a half times as much as the other types, so they decide the size of your bill.

1. **Send to fewer people.** An offer to 2,000 recent buyers often makes more sense than one to 20,000 old contacts.
2. **Do not hide offers in utility templates.** Meta checks the content and can move the template to the marketing category.
3. **Answer in one message.** Three short replies are three service messages.

Read the [full pricing guide](/blog/whatsapp-business-api-pricing-india) for worked examples and the billing changes that Indian accounts must complete by 31 December 2026.
`,
    faqs: [
      {
        question: "Is the WhatsApp Business app free?",
        answer:
          "Yes. The WhatsApp Business app on your phone is free. The charges on this page are for the WhatsApp Business Platform, also called the API, which connects WhatsApp to your software.",
      },
      {
        question: "Are service messages still free?",
        answer:
          "Only the first 1,000 per phone number each month. Meta started charging for the rest on 1 October 2026. Some pages, including parts of Meta's own website, still show the old rule.",
      },
      {
        question: "Do I pay for messages that are not delivered?",
        answer: "No. Meta charges when a message is delivered, not when you send it.",
      },
    ],
    related: ["whatsapp-link-generator", "payment-gateway-charges-calculator", "utm-link-builder", "profit-margin-calculator"],
    services: [
      { label: "WhatsApp and CRM Automation", path: "/services/crm-automation" },
      { label: "AI Agents", path: "/services/ai-agents" },
    ],
  },
  {
    slug: "amount-in-words",
    name: "Amount in Words Converter",
    title: "Amount in Words: English, Hindi, Marathi",
    description:
      "Convert rupees to words in English, Hindi and Marathi for cheques, invoices and agreements. Uses lakh and crore, and includes paise.",
    category: "business",
    summary: "Write any rupee amount in words, in three languages.",
    intro:
      "Type an amount and get it in words for a cheque, invoice or agreement, in English, Hindi and Marathi.",
    updated: UPDATED,
    guide: `
## How to write an amount on a cheque

1. Write the words on the line that starts with "Rupees". Begin at the far left, so that nobody can add a word in front.
2. End with **Only** (मात्र in Hindi, फक्त in Marathi), and draw a line through the space that is left.
3. Write the same amount in figures in the box, ending with \`/-\`, for example \`₹1,25,750/-\`.

**The words matter more than the figures.** Under section 18 of the Negotiable Instruments Act, if the two are different, the amount in words is the one that counts. In practice a bank will often return such a cheque, so check both.

## Lakh and crore

Indian numbering groups the last three digits, and then every two digits:

| Figures | Words | International |
| --- | --- | --- |
| 1,000 | One Thousand | 1 thousand |
| 1,00,000 | One Lakh | 100 thousand |
| 10,00,000 | Ten Lakh | 1 million |
| 1,00,00,000 | One Crore | 10 million |
| 1,00,00,00,000 | One Hundred Crore | 1 billion |

If your customer is outside India, write the amount in the international style on their copy, because many people there do not know the words lakh and crore.

## Common mistakes

- **Fourty** is wrong. The correct spelling is **Forty**.
- **Ninty** is wrong. The correct spelling is **Ninety**.
- **Lac** and **lakh** are both in use. Banks and the Reserve Bank mostly write lakh.
- **Paise** should be written out too: "and Fifty Paise Only".
- In Hindi and Marathi every number up to 99 has its own word, which is why it is easy to make a mistake by hand. For example, 59 is उनसठ in Hindi and एकोणसाठ in Marathi.

## Where it is needed

Amounts in words are usual on cheques, demand drafts, rent agreements, sale deeds, receipts and salary slips. GST rules do not ask for them on an invoice, but most businesses add them, because they make a later change easy to notice. The [GST invoice generator](/tools/gst-invoice-generator) adds the words automatically.
`,
    faqs: [
      {
        question: "How do I write 1,50,000 in words?",
        answer:
          "Rupees One Lakh Fifty Thousand Only. In Hindi it is एक लाख पचास हज़ार रुपये मात्र, and in Marathi एक लाख पन्नास हजार रुपये फक्त.",
      },
      {
        question: "Should I write Only at the end?",
        answer:
          "It is not required by law, but it is a good habit. It shows that the amount is complete, so nothing can be added after it.",
      },
      {
        question: "What is the largest amount the converter accepts?",
        answer: "Any amount below ₹10,000 crore, with paise.",
      },
    ],
    related: ["gst-invoice-generator", "salary-slip-generator", "quotation-maker", "land-area-converter"],
    services: [
      { label: "Custom Billing Software", path: "/services/custom-software-development" },
      { label: "Marathi Website and WhatsApp Setup", path: "/mr/website-whatsapp" },
    ],
  },
  {
    slug: "gst-number-validator",
    name: "GST Number Validator",
    title: "GST Number Check: GSTIN Validator",
    description:
      "Check if a GSTIN is written correctly. Tests the format and check digit and shows the state and PAN inside the number. Works without a captcha.",
    category: "business",
    summary: "Find typing mistakes in a GSTIN and see its state and PAN.",
    intro:
      "Paste a GST number to see whether it is written correctly, and which state and PAN it belongs to.",
    updated: UPDATED,
    guide: `
## What each part of a GSTIN means

A GSTIN has 15 characters. Take \`27AAPFU0939F1ZV\` as an example:

| Position | Example | Meaning |
| --- | --- | --- |
| 1 to 2 | 27 | State code. 27 is Maharashtra |
| 3 to 12 | AAPFU0939F | The PAN of the business |
| 13 | 1 | The number of this registration for the same PAN in the state |
| 14 | Z | Z by default |
| 15 | V | A check digit calculated from the other 14 characters |

The fourth letter of the PAN shows the type of holder: **P** for an individual, **C** for a company, **F** for a firm or LLP, **H** for a Hindu Undivided Family and **T** for a trust.

## What this check can and cannot tell you

**It can** find typing mistakes. If one character is wrong, the check digit does not match. This helps when you copy a number from a photo or a visiting card, where 0 and O or 1 and I look alike.

**It cannot** tell you whether the number is registered or active. Someone who invents a number and calculates the check digit will pass this test. For that you must search on the [official GST portal](https://services.gst.gov.in/services/searchtp), which shows the legal name, the status and the date of registration.

## Before you pay a new supplier

1. Check the number here for mistakes.
2. Search for it on the GST portal and confirm that the status is **Active**.
3. Compare the legal name on the portal with the name on the invoice and on the bank account.
4. Check that the first two digits match the state on the supplier's address.

These four steps take two minutes. If the supplier's registration is cancelled, you can lose the input tax credit on what you bought from them.

## State codes you will see most often

| Code | State | Code | State |
| --- | --- | --- | --- |
| 07 | Delhi | 27 | Maharashtra |
| 08 | Rajasthan | 29 | Karnataka |
| 09 | Uttar Pradesh | 30 | Goa |
| 19 | West Bengal | 33 | Tamil Nadu |
| 24 | Gujarat | 36 | Telangana |

If you build software that accepts GST numbers, run this check while the user types. It stops most wrong numbers before they reach your invoices and returns.
`,
    faqs: [
      {
        question: "Does a valid format mean the GST number is real?",
        answer:
          "No. It means that the number is written correctly. Search for it on the official GST portal to see whether it is registered and active.",
      },
      {
        question: "Can I find the business name from a GSTIN here?",
        answer:
          "No. Names are only available from the GST portal, which needs a captcha. This page shows the state, the PAN and the type of holder, because they are part of the number.",
      },
      {
        question: "Can one business have more than one GSTIN?",
        answer:
          "Yes. A business needs a separate registration in each state where it supplies from, and it can have several in one state. The 13th character counts them.",
      },
    ],
    related: ["gst-invoice-generator", "purchase-order-generator", "gst-calculator", "delivery-challan-generator"],
    services: [
      { label: "API Integration", path: "/services/api-integration" },
      { label: "Custom Billing Software", path: "/services/custom-software-development" },
    ],
  },
  {
    slug: "payment-gateway-charges-calculator",
    name: "Payment Gateway Charges Calculator",
    title: "Payment Gateway Charges Calculator",
    description:
      "See what you really receive after gateway fees and GST. Starts with Razorpay's published India rates and works with any other gateway.",
    category: "business",
    summary: "Work out gateway fees, GST on the fee and what reaches your bank.",
    intro:
      "Find out how much of a customer's payment reaches your bank, or what to charge so that you receive a fixed amount.",
    updated: UPDATED,
    guide: `
## How gateway charges are calculated

A payment gateway takes a percentage of each successful payment. GST at 18% is then added **on the fee**, not on the payment.

For a ₹1,000 payment at a 2% fee:

| Step | Amount |
| --- | --- |
| Customer pays | ₹1,000.00 |
| Gateway fee, 2% | ₹20.00 |
| GST on the fee, 18% of ₹20 | ₹3.60 |
| You receive | ₹976.40 |

So a "2%" gateway really costs **2.36%**. If you are registered for GST, you can normally claim the ₹3.60 back as input tax credit, and your cost is 2% again.

## Razorpay's published rates in India

These are from [Razorpay's price list](https://razorpay.com/pricing/), read on 23 December 2026. GST is extra.

| Payment type | Fee |
| --- | --- |
| UPI, debit and credit cards, netbanking, wallets, pay later, EMI | 2% |
| Corporate credit cards | 2.15% |
| International cards | Up to 3% |
| UPI QR codes | 0.99% |
| Payment pages and payment buttons | 0.2% more |
| Subscriptions on cards | 0.9% more |

Razorpay lists no set-up fee, yearly fee or refund fee. Money normally reaches your bank two working days after the payment. Businesses that process more than ₹5 lakh a month can ask for a lower rate.

## "I thought UPI was free"

Banks charge no merchant fee (MDR) on normal UPI payments. A gateway is a separate company, and it charges for its own service: the checkout page, the payment status and the settlement report. If you collect payments with your own [UPI QR code](/tools/upi-qr-code-generator), you pay nothing, but you must match each payment to an order yourself.

## Charging the right price

To receive exactly ₹1,000, you cannot simply add 2.36%. ₹1,023.60 minus 2.36% is ₹999.44. The correct formula is:

**price = amount you want ÷ (1 − fee × 1.18)**

At 2%, that gives ₹1,024.17. Choose **What I want to receive** and the calculator does this for you.

Most shops include the fee in their prices and do not show it as an extra line. A surprise charge at the last step is a common reason why people leave a checkout.
`,
    faqs: [
      {
        question: "What does Razorpay charge for a ₹1,000 payment?",
        answer:
          "At the standard 2% rate the fee is ₹20 plus ₹3.60 GST, so ₹976.40 reaches your bank.",
      },
      {
        question: "Is the fee charged on failed payments?",
        answer:
          "Razorpay's price list says 2% per successful transaction, so a failed payment has no fee.",
      },
      {
        question: "Can I use this for Cashfree, PayU, PhonePe or CCAvenue?",
        answer:
          "Yes. Type the percentage from your own agreement. The calculation is the same for every gateway that charges a percentage plus GST.",
      },
    ],
    related: ["upi-qr-code-generator", "profit-margin-calculator", "gst-calculator", "whatsapp-api-cost-calculator"],
    services: [
      { label: "E-commerce Development", path: "/services/ecommerce-development" },
      { label: "Payment and API Integration", path: "/services/api-integration" },
    ],
  },
  {
    slug: "profit-margin-calculator",
    name: "Profit Margin Calculator",
    title: "Profit Margin & Markup Calculator",
    description:
      "Find your selling price, profit, margin and markup from the cost. Includes the final price with GST. Works for shops, traders and online sellers.",
    category: "business",
    summary: "Turn a cost price into a selling price, margin and markup.",
    intro:
      "Work out what to charge, how much you keep and what the customer pays with GST.",
    updated: UPDATED,
    guide: `
## Margin and markup are not the same

Both describe the same profit, but they compare it with different numbers.

- **Margin** = profit ÷ **selling price** × 100
- **Markup** = profit ÷ **cost** × 100

An item costs ₹800 and sells for ₹1,000. The profit is ₹200. The margin is 200 ÷ 1,000 = **20%**. The markup is 200 ÷ 800 = **25%**.

Mixing them up costs real money. A shopkeeper who wants a 20% margin and adds 20% to the cost sells the item for ₹960. The real margin is only 16.7%, and ₹40 is lost on every sale.

| Margin you want | Markup you need |
| --- | --- |
| 10% | 11.1% |
| 20% | 25% |
| 25% | 33.3% |
| 30% | 42.9% |
| 40% | 66.7% |
| 50% | 100% |

## The formula for the selling price

**selling price = cost ÷ (1 − margin)**

For a cost of ₹800 and a margin of 20%: 800 ÷ 0.80 = ₹1,000.

## Leave GST out until the end

The GST you collect belongs to the government, so it is not part of your profit. Enter both prices **without** GST. The calculator adds the tax in the last line, to show what the customer pays.

If you are not registered for GST, you cannot claim back the tax on your purchases. In that case use the full amount you paid as the cost, tax included, and set GST on the sale to 0.

## Count the whole cost

The supplier's price is only the start. Before you decide on a margin, add:

- transport and packing for each item
- payment charges, about 2.36% of the price online ([calculate them here](/tools/payment-gateway-charges-calculator))
- marketplace commission, if you sell through one
- returns and damaged goods, spread over the items you do sell

Rent, salaries and electricity are not part of the item's cost. They are paid from the profit of all items together, which is why a 20% margin on each item is not 20% in your pocket.

## Discounts hurt more than they seem to

With a 20% margin, a 10% discount does not take away 10% of your profit. It takes away **half** of it: the price falls from ₹1,000 to ₹900 and the profit falls from ₹200 to ₹100. You need to sell twice as many to earn the same.
`,
    faqs: [
      {
        question: "What is a good profit margin for a shop?",
        answer:
          "It depends on the trade. Groceries work with thin margins and fast sales, while clothing and gifts need higher margins because stock moves slowly and some of it is sold at a discount. Compare with shops like yours, not with an average.",
      },
      {
        question: "How do I convert markup to margin?",
        answer:
          "Divide the markup by 100 plus the markup. A markup of 25% is 25 ÷ 125 = 20% margin.",
      },
      {
        question: "Can a margin be more than 100%?",
        answer:
          "No. Margin compares the profit with the selling price, so it is always below 100%. A markup can be any size.",
      },
    ],
    related: ["gst-calculator", "payment-gateway-charges-calculator", "quotation-maker", "barcode-generator"],
    services: [
      { label: "Billing and Stock Software", path: "/services/custom-software-development" },
      { label: "E-commerce Development", path: "/services/ecommerce-development" },
    ],
  },
  {
    slug: "barcode-generator",
    name: "Barcode Generator",
    title: "Free Barcode Generator (PNG, SVG)",
    description:
      "Create Code 128, EAN-13, UPC-A, Code 39 and ITF-14 barcodes online. Check digits are added for you. Download PNG or SVG for sharp printing.",
    category: "business",
    summary: "Create printable product, shelf and carton barcodes.",
    intro:
      "Make a barcode for your products, shelves or assets and download it as an image or a print-ready SVG.",
    updated: UPDATED,
    guide: `
## Which barcode do you need?

| Type | Use it for | What it can hold |
| --- | --- | --- |
| Code 128 | Your own shop, stock and assets | Letters, numbers and symbols |
| EAN-13 | Products sold in shops and online | 13 digits |
| UPC-A | Products sold in the US and Canada | 12 digits |
| Code 39 | Older scanners and asset tags | Capital letters and numbers |
| ITF-14 | Outer cartons | 14 digits |

**If you only scan inside your own business, choose Code 128.** It is compact and every modern scanner reads it.

## Do you have to register a barcode?

**For your own shop, no.** You can invent any code, such as \`SHIRT-BLU-M\`, and link it to the item in your billing software.

**To sell through supermarkets or large marketplaces, yes.** Those EAN numbers are issued by GS1 so that no two products in the world share one. In India you get them from GS1 India, and they usually start with 890. This page can draw the barcode for a number you own, but it cannot give you an official number. If you invent an EAN, it may already belong to someone else's product.

## The check digit

The last digit of an EAN, UPC or ITF code is calculated from the others, so that a scanner notices a misread. Type the number without it and the generator adds it. For example, \`890123456789\` becomes \`8901234567890\`.

## How to print barcodes that scan

- **Use the SVG file.** It stays sharp at any size. A PNG becomes blurry when you make it larger.
- **Print dark bars on a light background.** Red bars do not work, because most scanners use red light and cannot see them.
- **Keep the white space at both ends.** The scanner needs it to find the start and the end.
- **Do not make it too small.** For an EAN-13, the standard width is about 37 mm, and it should not be smaller than 80% of that.
- **Test one label** with your real scanner before you print a full roll.

## From labels to a stock system

A barcode is only useful if something records the scan. A spreadsheet works for a few dozen items. When two people sell at the same time, or you have more than one shop, you need software that reduces the stock with each sale. We compare both in [billing software and spreadsheets](/blog/retail-billing-stock-control-software-vs-spreadsheets).
`,
    faqs: [
      {
        question: "Is this barcode generator free for commercial use?",
        answer:
          "Yes. You can print the barcodes on products, labels and packaging without a fee or credit.",
      },
      {
        question: "Can I scan the barcode with a phone?",
        answer:
          "Yes. A barcode app reads it. A dedicated USB or Bluetooth scanner is much faster at a counter, and it types the code like a keyboard.",
      },
      {
        question: "What is the difference between a barcode and a QR code?",
        answer:
          "A barcode holds a short number or text that your software looks up. A QR code can hold a full link or payment request, and a phone camera can open it directly.",
      },
    ],
    related: ["delivery-challan-generator", "upi-qr-code-generator", "profit-margin-calculator", "gst-invoice-generator"],
    services: [
      { label: "Billing and Stock Software", path: "/services/custom-software-development" },
      { label: "Android Apps for Shops", path: "/services/mobile-app-development" },
    ],
  },
  {
    slug: "utm-link-builder",
    name: "UTM Link Builder",
    title: "UTM Link Builder for Campaigns",
    description:
      "Build clean UTM tracking links for WhatsApp, Instagram, Google Ads, email and printed QR codes, and see in Google Analytics what brings visitors.",
    category: "business",
    summary: "Tag your links and see which campaign brings visitors.",
    intro:
      "Add campaign tags to a link, so Google Analytics can tell you which post, ad or poster brought each visitor.",
    updated: UPDATED,
    guide: `
## What a UTM link does

You share the same page on WhatsApp, Instagram and a poster. In Google Analytics, many of those visits look the same or are listed as "direct". UTM tags are short labels at the end of the link that keep them apart:

\`https://example.com/offer?utm_source=instagram&utm_medium=social&utm_campaign=diwali-offer\`

The page opens normally. Analytics reads the labels and saves them with the visit.

## The five tags

| Tag | Question it answers | Examples |
| --- | --- | --- |
| utm_source | Where did they come from? | instagram, google, newsletter |
| utm_medium | What kind of channel? | social, cpc, email |
| utm_campaign | Which campaign? | diwali-offer, launch-jan-2027 |
| utm_term | Which paid keyword? | billing-software |
| utm_content | Which version of the link? | story-link, blue-button |

The first three are enough for most small businesses.

## Four rules that keep reports clean

1. **Always use small letters.** Analytics treats \`Instagram\` and \`instagram\` as two different sources. The builder fixes this for you.
2. **Use the usual words for the medium.** Google Analytics sorts visits into channels by looking at this tag. \`social\`, \`email\` and \`cpc\` are understood. A word such as \`insta-post\` ends up under "Unassigned".
3. **Never tag links inside your own website.** A tagged menu link replaces the real source, and a visitor from Google suddenly looks like one from your homepage.
4. **Never put names, phone numbers or email addresses in a tag.** Everyone can see them in the address bar, and Google does not allow personal data in Analytics.

## Where to see the results

In Google Analytics 4, open **Reports → Acquisition → Traffic acquisition**. Change the first column to **Session source / medium** or **Session campaign**. New visits can take a day to appear in this report. To test a link at once, open it yourself and look at the **Realtime** report.

## QR codes and posters

Print is the easiest place to lose track. Make one tagged link for each location, for example \`utm_source=poster&utm_medium=offline&utm_campaign=kolhapur-station\`, turn it into a QR code, and you can compare locations by real visits.
`,
    faqs: [
      {
        question: "Do UTM links hurt SEO?",
        answer:
          "Not when you use them for campaigns. Your page should have a canonical tag that points to the clean address, so that search engines ignore the tagged copies. Most website systems add it automatically.",
      },
      {
        question: "Should I tag Google Ads links by hand?",
        answer:
          "Usually not. Google Ads has auto-tagging, which adds its own label and gives Analytics more detail. Use UTM tags for other platforms.",
      },
      {
        question: "Can I shorten a UTM link?",
        answer:
          "Yes. The tags still work after the short link opens the full address.",
      },
    ],
    related: ["whatsapp-link-generator", "whatsapp-api-cost-calculator", "upi-qr-code-generator", "json-formatter"],
    services: [
      { label: "SEO and Analytics", path: "/services/seo-optimization" },
      { label: "Website Development", path: "/services/website-development" },
    ],
  },
  {
    slug: "json-formatter",
    name: "JSON Formatter",
    title: "JSON Formatter, Validator & Minifier",
    description:
      "Format, check and minify JSON in your browser. Keeps large numbers and duplicate keys exactly as they are, and shows where an error is.",
    category: "developer",
    summary: "Format, validate and minify JSON without changing its values.",
    intro:
      "Paste JSON to make it readable, find errors or minify it. Your data stays in your browser.",
    updated: UPDATED,
    guide: `
## This formatter does not change your data

Many online formatters read your JSON into JavaScript and write it out again. That can change it without a warning. This is what \`JSON.stringify(JSON.parse(text))\` does:

| In your JSON | After a simple formatter | Here |
| --- | --- | --- |
| \`12345678901234567890\` | \`12345678901234567000\` | Unchanged |
| \`1.0\` | \`1\` | Unchanged |
| \`{"a": 1, "a": 2}\` | \`{"a": 2}\` | Both keys kept |

The first row causes real bugs. JavaScript cannot hold every whole number above 9,007,199,254,740,991, and IDs from databases and social networks are often longer than that. This tool checks the syntax first and then changes only the spaces and line breaks.

## Common JSON errors

- **Trailing comma:** \`[1, 2, 3,]\` is fine in JavaScript, but not in JSON.
- **Single quotes:** strings and keys need double quotes: \`{"name": "Asha"}\`.
- **Keys without quotes:** \`{name: "Asha"}\` is a JavaScript object, not JSON.
- **Comments:** JSON has none. Files such as \`tsconfig.json\` use an extended format.
- **Python output:** \`True\`, \`False\` and \`None\` must be \`true\`, \`false\` and \`null\`. Use \`json.dumps()\` and not \`print()\`.
- **NaN and Infinity:** these are not valid JSON numbers. Use \`null\` or a string.
- **HTML in place of JSON:** an error about an unexpected \`<\` at the start means that the server sent a web page, often an error or a login page. Check the status code of the response.

## Format JSON without a website

For large files, or data you must not paste anywhere, use the command line:

- With **jq**: \`jq . data.json\`
- With **Python**: \`python3 -m json.tool data.json\`
- In **VS Code**: open the file and run **Format Document**

Be careful with long IDs here as well. Older versions of jq round large numbers.

## When to minify

Minifying removes spaces and line breaks. It helps when JSON is stored in a database column, an environment variable or a QR code. For a web API it matters less than you might expect, because servers compress responses with gzip or Brotli and most of the saving disappears.
`,
    faqs: [
      {
        question: "Is it safe to paste private data?",
        answer:
          "The formatting happens in your browser and the text is not sent to our server. This page does load Google Analytics and may show Google ads, so for passwords, keys or customer records use jq or your code editor.",
      },
      {
        question: "Why does my JSON show an error when it looks correct?",
        answer:
          "The usual causes are a trailing comma, curly quotes copied from a document, or an invisible character at the start of a file. Delete and retype the character at the position in the error message.",
      },
      {
        question: "What is the size limit?",
        answer:
          "There is no fixed limit. Files of a few megabytes work, but the page can become slow above that because it formats as you type.",
      },
    ],
    related: ["sql-formatter", "jwt-decoder", "uuid-generator", "cidr-calculator"],
    services: [
      { label: "API Integration", path: "/services/api-integration" },
      { label: "Custom Software", path: "/services/custom-software-development" },
    ],
  },
  {
    slug: "jwt-decoder",
    name: "JWT Decoder",
    title: "JWT Decoder: Read a Token Safely",
    description:
      "Decode a JSON Web Token in your browser. See the header, claims and expiry time. No ads on this page, and your token is not sent anywhere.",
    category: "developer",
    summary: "Read a token's header, claims and expiry. No ads on this page.",
    intro:
      "Paste a JSON Web Token to read its header, its claims and when it expires. It is decoded in your browser.",
    updated: UPDATED,
    ads: false,
    guide: `
## Treat a token like a password

Until it expires, anyone who has an access token can act as its user. Before you paste one into any website, this one included:

- Prefer a token from a **test environment** or one that has already expired.
- If you pasted a live token somewhere you do not trust, sign out of that session or revoke it.
- We do not load ads on this page, so no advertising script can read your token. The site's analytics script does load, as it does on our other pages.

To decode a token without any website, run this in your browser's console and replace TOKEN:

\`JSON.parse(atob("TOKEN".split(".")[1].replace(/-/g, "+").replace(/_/g, "/")))\`

## The three parts

A signed JWT is three pieces of Base64URL text joined by dots: \`header.payload.signature\`.

- **Header:** the signing algorithm (\`alg\`) and often the ID of the key (\`kid\`).
- **Payload:** the claims, which are statements about the user and the token.
- **Signature:** proof that the first two parts were not changed.

The payload is **encoded, not encrypted**. Everyone who holds the token can read it. Never put passwords, card details or other secrets in it.

## Common claims

| Claim | Meaning |
| --- | --- |
| iss | Who issued the token |
| sub | Who the token is about, usually a user ID |
| aud | Which service should accept it |
| exp | When it expires, in seconds since 1970 |
| nbf | The time before which it is not valid |
| iat | When it was issued |

Times are in **seconds**. JavaScript's \`Date.now()\` is in milliseconds, and mixing them up is a common reason why every token seems to have expired.

## Decoding is not verifying

This page shows what a token says. It does not check that it is true. On your server, always:

1. **Verify the signature** with a maintained library, and never with your own code.
2. **Fix the algorithm in your settings.** Do not trust the \`alg\` value in the token. Attackers have used \`none\`, or switched RS256 to HS256, to get fake tokens accepted.
3. **Check \`exp\`, \`iss\` and \`aud\`.** A real token that was issued for another service must be refused.

## Why a token is rejected

- **It has expired.** Look at the expiry time above. A server clock that is a few minutes wrong causes the same error.
- **Wrong audience or issuer.** This often happens when staging and production are mixed.
- **Changed text.** A space, a line break or a missing character at the end breaks the signature.
- **The word "Bearer" is missing** from the \`Authorization\` header, or is there twice.
`,
    faqs: [
      {
        question: "Can this tool check the signature?",
        answer:
          "No. That needs the secret or public key, and you should never paste a secret key into a website. Verify signatures in your own code.",
      },
      {
        question: "Can someone read my JWT without the key?",
        answer:
          "Yes. The payload is only encoded. The key is needed to create or verify a token, not to read it. Encrypted tokens (JWE) have five parts and cannot be read without a key.",
      },
      {
        question: "How long should an access token be valid?",
        answer:
          "Short lifetimes, often 5 to 60 minutes, with a refresh token are common. A signed token is hard to cancel early, so its lifetime decides how long a stolen one stays useful.",
      },
    ],
    related: ["json-formatter", "uuid-generator", "sql-formatter", "cidr-calculator"],
    services: [
      { label: "API Integration", path: "/services/api-integration" },
      { label: "Custom Software", path: "/services/custom-software-development" },
    ],
  },
  {
    slug: "uuid-generator",
    name: "UUID Generator",
    title: "UUID Generator: v4 and v7 in Bulk",
    description:
      "Generate up to 1,000 random (v4) or time-ordered (v7) UUIDs at once and copy them. Made in your browser with a secure random source.",
    category: "developer",
    summary: "Create up to 1,000 v4 or v7 UUIDs at a time.",
    intro:
      "Create random or time-ordered unique IDs in bulk and copy them with one click.",
    updated: UPDATED,
    guide: `
## Version 4 or version 7?

| | Version 4 | Version 7 |
| --- | --- | --- |
| Made from | 122 random bits | A timestamp in milliseconds and 74 random bits |
| Sorts by creation time | No | Yes |
| Shows when it was made | No | Yes |
| Good for | Public IDs, tokens for links, anything | Primary keys in a database |

**For a new database table, version 7 is usually the better choice.** Databases keep the primary key in a sorted index. Random v4 values land all over that index, which makes inserts slower as the table grows. Version 7 values arrive almost in order, so new rows go to the end.

**For an ID that strangers can see, think about version 4.** A v7 value contains the time it was created. If a customer's ID shows when they signed up, that may be more than you want to tell.

Version 7 was standardised in RFC 9562 in May 2024.

## Can two UUIDs be the same?

In theory yes, in practice no. With version 4 you would need to generate about 2.7 quintillion (2.7 × 10¹⁸) values before the chance of a single duplicate reaches 50%. This is only true with a good random source. This page uses the browser's cryptographic generator and not \`Math.random()\`, which is not safe for this purpose.

## Generate UUIDs in code

- **JavaScript:** \`crypto.randomUUID()\` returns a v4 value. In browsers it needs HTTPS or localhost.
- **Python:** \`uuid.uuid4()\`. Python 3.14 and later also have \`uuid.uuid7()\`.
- **PostgreSQL:** \`gen_random_uuid()\` for v4. PostgreSQL 18 and later have \`uuidv7()\`.
- **MySQL:** \`UUID()\` returns the older version 1, which is based on time and not random.

## Storing them well

- Use a **native uuid column** or 16 bytes of binary. A text column needs 36 bytes for each value, and again in every index.
- Compare them **without regard to capital letters**. \`A1B2\` and \`a1b2\` are the same value.
- **A UUID is not a password.** It is hard to guess, but it ends up in logs and browser history. Check permissions on the server as well.
`,
    faqs: [
      {
        question: "Is a GUID the same as a UUID?",
        answer:
          "Yes, for almost every purpose. GUID is Microsoft's name for the same 128-bit identifier. Some Microsoft tools show it in capital letters or curly brackets.",
      },
      {
        question: "Are the UUIDs stored or sent anywhere?",
        answer:
          "No. They are created in your browser, and no copy is sent to us.",
      },
      {
        question: "Can I remove the hyphens?",
        answer:
          "Yes. The hyphens are only for reading. Choose No hyphens to get 32 characters, and make sure that your other systems expect the same style.",
      },
    ],
    related: ["json-formatter", "jwt-decoder", "sql-formatter", "cidr-calculator"],
    services: [
      { label: "Custom Software", path: "/services/custom-software-development" },
      { label: "API Integration", path: "/services/api-integration" },
    ],
  },
  {
    slug: "sql-formatter",
    name: "SQL Formatter",
    title: "SQL Formatter for MySQL & PostgreSQL",
    description:
      "Format messy SQL into readable queries. Supports MySQL, PostgreSQL, SQL Server, SQLite, Oracle and BigQuery. Text inside quotes stays unchanged.",
    category: "developer",
    summary: "Make long SQL queries readable, for seven databases.",
    intro:
      "Paste a query and get clean, indented SQL. Choose your database so that its special syntax is understood.",
    updated: UPDATED,
    guide: `
## Choose the right database

SQL is not the same everywhere, and the formatter needs to know which kind it is reading. If you see an error, the database setting is the first thing to check.

| You see | Choose |
| --- | --- |
| Names in backticks: \`orders\` | MySQL or BigQuery |
| \`::text\`, \`$1\` or \`ILIKE\` | PostgreSQL |
| Names in brackets, \`TOP 10\` or \`@variable\` | SQL Server |
| \`ROWNUM\`, \`NVL\` or \`:variable\` | Oracle PL/SQL |

## Formatting is safe

Formatting changes spaces, line breaks and, if you want, the case of keywords. It does not change table names, column names or text in quotes. A value such as \`'paid, shipped'\` stays exactly as it was, and the query returns the same result.

It is still text. The formatter does not connect to a database, so it cannot tell you whether a table exists or whether the query is fast.

## Why readable SQL finds bugs

When each condition has its own line, mistakes become visible. Three to look for:

**A LEFT JOIN that behaves like an INNER JOIN.** If the \`WHERE\` clause tests a column of the right-hand table, rows without a match disappear. Move the condition into the \`ON\` part.

**AND mixed with OR without brackets.** \`status = 'paid' OR status = 'sent' AND total > 1000\` also returns every paid order below 1,000, because AND is evaluated first. Write \`(status = 'paid' OR status = 'sent') AND total > 1000\`.

**NOT IN with an empty value.** If the list or subquery contains a \`NULL\`, \`NOT IN\` returns no rows at all. Use \`NOT EXISTS\`.

## A style that works in teams

- Keywords in capitals, names in small letters with underscores.
- One selected column per line when there are more than three.
- Every table gets a short alias that makes sense: \`o\` for orders, not \`t1\`.
- Name the columns you need. Avoid \`SELECT *\` in application code, because a new column can break things or slow them down.

Do not argue about style in code reviews. Choose one, let a tool apply it, and use the review to talk about the logic.

## Never build queries from user input

If your code joins a query and a value from a form, an attacker can change the query. Use parameters, such as \`WHERE id = $1\` or \`WHERE id = ?\`, in every language and with every database.
`,
    faqs: [
      {
        question: "Is my query sent to a server?",
        answer:
          "No. The formatter runs in your browser. Even so, remove passwords and customer data from a query before you paste it into any website.",
      },
      {
        question: "Can it format stored procedures?",
        answer:
          "Simple ones, yes. Long procedures with loops and conditions can produce uneven results. Format the queries inside them one at a time.",
      },
      {
        question: "Does formatting make a query faster?",
        answer:
          "No. The database ignores spaces. To see why a query is slow, run EXPLAIN in your database and look for full table scans on large tables.",
      },
    ],
    related: ["json-formatter", "uuid-generator", "jwt-decoder", "cidr-calculator"],
    services: [
      { label: "Custom Software", path: "/services/custom-software-development" },
      { label: "Cloud Solutions", path: "/services/cloud-solutions" },
    ],
  },
  {
    slug: "cidr-calculator",
    name: "CIDR Calculator",
    title: "CIDR & Subnet Calculator (IPv4)",
    description:
      "Enter an IPv4 range such as 10.0.0.0/16 to see its first and last address, subnet mask, wildcard mask and usable hosts. Handles /31 and /32.",
    category: "developer",
    summary: "See the addresses, mask and size of an IPv4 range.",
    intro:
      "Type an IPv4 range in CIDR form to see where it starts and ends, its masks and how many addresses you can use.",
    updated: UPDATED,
    guide: `
## What the number after the slash means

An IPv4 address has 32 bits. In \`192.168.1.0/24\`, the first 24 bits are the network and the other 8 bits are for devices. Eight bits give 2⁸ = 256 addresses.

**Each step up halves the range, and each step down doubles it.** A /25 is half of a /24, and a /23 is two of them.

| Prefix | Mask | Addresses | Usable |
| --- | --- | --- | --- |
| /32 | 255.255.255.255 | 1 | 1 |
| /31 | 255.255.255.254 | 2 | 2 |
| /30 | 255.255.255.252 | 4 | 2 |
| /28 | 255.255.255.240 | 16 | 14 |
| /26 | 255.255.255.192 | 64 | 62 |
| /24 | 255.255.255.0 | 256 | 254 |
| /20 | 255.255.240.0 | 4,096 | 4,094 |
| /16 | 255.255.0.0 | 65,536 | 65,534 |

## Why two addresses are missing

In a normal range the first address names the network and the last one is for broadcasts, so neither can be given to a device. There are two exceptions. A **/31** is used for a link between two routers and both addresses work (RFC 3021). A **/32** is a single address, which you often see in firewall rules.

## Cloud networks keep more for themselves

AWS reserves **five** addresses in every subnet, not two. A /28 has 16 addresses, and only 11 of them are left for your servers. A /28 is also the smallest subnet AWS allows. Other cloud providers have their own numbers, so check before you choose a small range.

## Private ranges

These three ranges are for internal networks and are not reachable from the internet:

- \`10.0.0.0/8\` has about 1.68 crore (16.8 million) addresses
- \`172.16.0.0/12\` runs from 172.16.0.0 to 172.31.255.255, and **not** to 172.255.255.255
- \`192.168.0.0/16\` has 65,536 addresses

The second one is often written wrongly in firewall rules, which then trust public addresses by mistake.

## Planning tips

1. **Avoid 192.168.0.0/24 and 192.168.1.0/24 for an office or cloud network.** Most home routers use them, and a VPN from such a home will not work properly.
2. **Leave space.** Changing the range of a running network is painful. Start with a /16 for a cloud network, and use /20 or /24 parts of it.
3. **Do not reuse the same range** for staging and production. You cannot connect two networks that overlap.
4. **In a firewall rule, \`/32\` means exactly one address,** and \`0.0.0.0/0\` means the whole internet. Never open a database port to the second one.
`,
    faqs: [
      {
        question: "How many addresses are in a /24?",
        answer:
          "256 in total. 254 are usable in a normal network, because the first and the last address are reserved.",
      },
      {
        question: "Can I enter an address in the middle of a range?",
        answer:
          "Yes. If you type 192.168.1.77/24, the calculator finds the network it belongs to, 192.168.1.0/24.",
      },
      {
        question: "Does it work with IPv6?",
        answer:
          "Not yet. IPv6 networks almost always use a /64 for each subnet, so there is less to calculate.",
      },
    ],
    related: ["uuid-generator", "json-formatter", "jwt-decoder", "sql-formatter"],
    services: [
      { label: "Cloud Solutions", path: "/services/cloud-solutions" },
      { label: "API Integration", path: "/services/api-integration" },
    ],
  },
];

export const TOOL_GROUPS: { category: ToolCategory; heading: string; text: string }[] = [
  {
    category: "business",
    heading: "For your business",
    text: "Billing, GST, payments and marketing, made for shops and small businesses in India.",
  },
  {
    category: "land",
    heading: "For land and construction",
    text: "Guntha, 7/12, brass and concrete, in the units used in Maharashtra.",
  },
  {
    category: "developer",
    heading: "For developers",
    text: "Quick helpers for APIs, databases and networks.",
  },
];

export function getTool(slug: string): ToolInfo | undefined {
  return TOOLS.find((tool) => tool.slug === slug);
}
