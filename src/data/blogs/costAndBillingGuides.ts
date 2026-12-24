import type { BlogPost } from "@/lib/blog-data";

const TEAM = { name: "dieVekter Team", isTeam: true };

export const COST_AND_BILLING_GUIDES: BlogPost[] = [
  {
    id: 24,
    title: "WhatsApp Business API Pricing in India: Rates, Free Messages and Examples",
    slug: "whatsapp-business-api-pricing-india",
    category: "business-automation",
    excerpt:
      "What Meta charges per WhatsApp message in India, what is still free after the October 2026 change, three worked examples and the 31 December 2026 billing deadline.",
    content: `
Meta charges between ₹0.1150 and ₹0.8631 for each WhatsApp message that a business sends to a customer in India through the API. Marketing messages are the expensive ones. Messages from customers to you are free.

Two things changed recently, and many websites still show the old rules. Since 1 October 2026, replies to customers are no longer completely free. And Indian accounts that are not billed in rupees by 31 December 2026 will stop delivering messages. Both are explained below.

## WhatsApp API rates in India

We read these list rates in Meta's own rate calculator on 23 December 2026. They are for messages to people with Indian phone numbers, before tax.

| Message type | Rate per message | What it is for |
| --- | --- | --- |
| Marketing | ₹0.8631 | Offers, launches, festival wishes, abandoned carts |
| Utility | ₹0.1150 | Order, delivery, payment and appointment updates |
| Authentication | ₹0.1150 | One-time passwords |
| Service | ₹0.1150 after the first 1,000 a month | Your replies to a customer's message |

Meta says that its rupee rates for India will not change on 1 January 2027. It publishes changes four times a year, on 1 January, 1 April, 1 July and 1 October, so check again when you plan a large campaign.

You pay **per delivered message**. If a message does not arrive, there is no charge.

## What changed on 1 October 2026

Until 30 September 2026, two kinds of messages were free: all replies in the 24-hour service window, and utility templates sent in that window. Both are charged now.

- **Service messages:** the first 1,000 each month are free for every phone number. After that, each one costs ₹0.1150. Unused free messages do not move to the next month.
- **Utility templates:** they are charged every time, even while a conversation is open.

There is one trap. If your account has **no payment method**, Meta does not send you a bill after message 1,000. It simply stops delivering your replies. Add a payment method even if you expect to stay in the free limit.

## The 31 December 2026 deadline for Indian accounts

If you pay Meta directly and your billing country is India, all your WhatsApp accounts must be billed in Indian rupees by **31 December 2026**. From 1 January 2027, Meta will not deliver messages from accounts of these businesses that are still in another currency, such as US dollars.

- **If you pay Meta directly:** open your billing settings, look at the currency of every WhatsApp account, and move any that is not in INR. Do not forget old or test accounts that still send messages.
- **If you pay through a provider:** ask them in writing whether your account has been moved to INR.

## Which messages are free?

1. **Everything customers send you.**
2. **The first 1,000 service messages** per phone number per month.
3. **Messages after a click-to-WhatsApp ad.** If a customer writes to you from such an ad on their phone, and you answer in 24 hours, your messages to them are free for up to 7 days. This includes marketing and utility messages. You still pay for the ad.

The WhatsApp Business **app** is also free. You only pay these rates if you connect WhatsApp to software through the API.

## Three worked examples

These use the list rates above, without tax or provider fees.

### A clinic that sends appointment reminders

| Messages | Calculation | Cost |
| --- | --- | --- |
| 1,500 reminders (utility) | 1,500 × ₹0.1150 | ₹172.50 |
| 800 replies (service) | Under 1,000, so free | ₹0 |
| **Total per month** | | **₹172.50** |

### An online store with regular offers

| Messages | Calculation | Cost |
| --- | --- | --- |
| 10,000 offers (marketing) | 10,000 × ₹0.8631 | ₹8,631 |
| 6,000 order updates (utility) | 6,000 × ₹0.1150 | ₹690 |
| 2,000 login codes (authentication) | 2,000 × ₹0.1150 | ₹230 |
| 4,000 replies (service) | 3,000 × ₹0.1150 | ₹345 |
| **Total per month** | | **₹9,896** |

### A coaching institute at admission time

| Messages | Calculation | Cost |
| --- | --- | --- |
| 50,000 course offers (marketing) | 50,000 × ₹0.8631 | ₹43,155 |
| 5,000 replies (service) | 4,000 × ₹0.1150 | ₹460 |
| **Total per month** | | **₹43,615** |

In the second and third examples, marketing is 87% and 99% of the bill. Put your own numbers in the [WhatsApp API cost calculator](/tools/whatsapp-api-cost-calculator).

## The other costs

Meta's rate is only one part. Ask every provider these questions before you sign:

- **Is there a monthly fee**, and how many team members does it include?
- **Do you add an amount to each message?** Ask for the final price of one marketing and one utility message in rupees.
- **Do I pay in advance**, and does the balance expire?
- **Is the phone number mine?** Can I move it to another provider later?
- **What does setup cost?** This includes templates, the chatbot, and the connection to your billing software or CRM.

GST is added on top. If you are registered, you can normally claim it back.

## How to keep the bill low

**Choose who gets an offer.** The price is the same for a customer who buys every month and for one who forgot you two years ago. Fewer, better chosen messages also lead to fewer blocks, and that protects your number.

**Use the correct category.** An order update that ends with "and get 20% off your next order" is marketing, even if you called it utility. Meta checks templates and can change the category, and then you pay seven and a half times more.

**Say it in one message.** "Hi", "How can I help?" and "We are open until 8" are three charges after the free limit. One good reply is one charge.

**Collect permission first.** Only message people who agreed to hear from you, and make it easy to stop. It is required by WhatsApp's policy, and people who asked for your messages are the ones who buy.

## Do you need the API at all?

| Your situation | What fits |
| --- | --- |
| One person answers, up to a few dozen chats a day | The free WhatsApp Business app |
| Several people must answer from one number | API with a shared inbox |
| Order and payment updates should go out by themselves | API connected to your software |
| Questions repeat all day, also at night | API with a chatbot and a person for difficult cases |

If the free app still works for you, stay with it. When you outgrow it, read how to [automate WhatsApp leads without losing the human touch](/blog/whatsapp-crm-lead-automation-growing-indian-businesses).
`,
    author: TEAM,
    date: "December 23, 2026",
    tags: ["WhatsApp API", "Pricing", "India", "Automation"],
    coverImage: "/images/blog/whatsapp-business-api-pricing-india.jpg",
    relatedPosts: [20, 11, 25],
    relatedServices: [
      { label: "WhatsApp API Cost Calculator", path: "/tools/whatsapp-api-cost-calculator" },
      { label: "WhatsApp and CRM Automation", path: "/services/crm-automation" },
      { label: "AI Chatbots", path: "/services/ai-chatbots" },
    ],
    officialReferences: [
      {
        name: "Meta: pricing rules for developers",
        url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
      },
      { name: "WhatsApp: rate calculator", url: "https://whatsappbusiness.com/products/platform-pricing/" },
    ],
  },
  {
    id: 25,
    title: "Website Development Cost in India (2026): What You Pay For and How to Compare Quotes",
    slug: "website-development-cost-india",
    category: "website-development",
    excerpt:
      "Published price ranges for business websites and online stores in India, the yearly costs that quotes leave out, and a checklist to compare two offers fairly.",
    content: `
Indian agencies that publish their prices often put a small business website at roughly **₹25,000 to ₹60,000**, and an online store at **₹35,000 to ₹3 lakh or more**. You will also find offers for ₹5,000, and quotes above ₹1 lakh for what looks like the same site.

That spread is not random. This guide explains what moves the price, what you will pay every year after launch, and how to see whether two quotes really offer the same thing.

## Typical prices in 2026

We compared price guides published by five Indian agencies in 2026. They are listed at the end. Use these numbers as a starting point and not as a fixed price list. They come from companies that sell websites, and their definitions differ.

| Type of website | Published range | What it usually includes |
| --- | --- | --- |
| Small business site, 5 to 10 pages | ₹15,000 to ₹1.2 lakh, often ₹25,000 to ₹60,000 | Design, mobile layout, contact form, basic SEO |
| Online store | ₹35,000 to ₹3 lakh+ | Products, cart, payments, delivery, order emails |
| Small site by a freelancer | ₹10,000 to ₹80,000 | Depends on the person. Agree on support in writing |

Custom software, such as a booking system, a customer portal or a site connected to your billing software, does not fit in a table. The price depends on what it must do, and a serious supplier will ask many questions before naming one.

## What makes a website cost more

**Design made for you.** A ready-made theme with your logo and photos is the cheapest route. A layout designed around your customers takes days of work.

**Content.** Someone has to write the text and take the photos. If the quote does not mention it, the person is you. Projects are delayed by missing content more often than by programming.

**Number of page types, not pages.** Twenty product pages with the same layout are one design. Five pages that all look different are five designs.

**Functions.** Payments, logins, bookings, several languages and connections to other software each add building, testing and later maintenance.

**Speed and search.** A site can look the same and load in one second or in six. Making it fast and easy for Google to read is work you cannot see in a demo. We explain the difference in [custom websites and templates](/blog/custom-react-websites-vs-templates-technical-seo-indian-businesses).

## The costs after launch

The first quote is only part of the money. These ranges come from the same published guides.

| Yearly or monthly cost | Published range |
| --- | --- |
| Domain and hosting | ₹3,000 to ₹13,000 a year |
| Maintenance and small changes | ₹1,000 to ₹8,000 a month |
| Payment gateway | About 2% of each online payment, plus GST on the fee |

An example: a ₹40,000 site with ₹8,000 for hosting and ₹3,000 a month for maintenance costs ₹84,000 in the first year and ₹44,000 in each year after that. Over three years that is ₹1,72,000, more than four times the first quote. This is why you should compare the **three-year cost** and not the price of the launch.

You do not always need a monthly contract. A simple site that rarely changes can work with payment per change. A site with a store or a plugin system needs regular security updates.

If you sell online, use the [payment gateway charges calculator](/tools/payment-gateway-charges-calculator) to see what reaches your bank.

## Why ₹5,000 websites exist

A very low price is possible when the work is very small: a theme is installed, your logo is added, and the job is done in a day. For a stall that needs an address and a phone number online, that can be enough.

Ask these questions first:

- In whose name is the **domain** registered? It must be yours.
- What does the **second year** cost? Some offers earn their money at renewal.
- Will you get the **files and logins** if you leave?
- Is the theme or plugin **licensed**? Pirated copies often contain malware.

## How to compare two quotes

Send both companies the same one-page description. Say what your business does, who the customers are, what a visitor should do on the site, which functions you need, and two or three sites you like. Then fill in this list for each quote:

1. How many page designs are included, and how many rounds of changes?
2. Who writes the text and provides the photos?
3. Is the mobile version designed, or only made to fit?
4. Which SEO work is included? Ask for a list. "SEO friendly" means nothing by itself.
5. Will Google Analytics and Search Console be set up in **your** Google account?
6. Who owns the domain, the hosting account, the design and the code after the last payment?
7. What is the yearly cost, and what does it cover?
8. How are later changes priced?
9. When is each payment due? Payment by stages is safer for both sides.
10. Who will you call when the site is down?

If one quote is much cheaper, this list usually shows what is missing.

## Warning signs

- **"First place on Google, guaranteed."** Nobody can promise this, and Google itself warns against companies that do.
- **Full payment in advance.**
- **No written scope.** Without one, every later wish becomes an argument.
- **The domain is in the agency's name.** Getting it back can take months.
- **No live examples** that you can open on your own phone.

## How to spend less without regret

**Start small.** Four good pages that explain what you sell, where you are and how to reach you do more than twenty thin ones. Add the rest when customers ask for it.

**Prepare the content yourself.** Real photos of your shop, work and team cost little, and they build more trust than stock pictures.

**Use WhatsApp before a full store.** With a few dozen products, a catalogue page with a [WhatsApp link](/tools/whatsapp-link-generator) and a [UPI QR code](/tools/upi-qr-code-generator) lets you test whether people buy online at all.

**Do not save on the domain, the backup or the mobile version.** These three are the expensive ones to repair later.

## Get a price for your project

A useful quote needs a short conversation. [Tell us what you need](/contact), and we will tell you what we would build, what we would leave out and what it costs each year.
`,
    author: TEAM,
    date: "December 23, 2026",
    tags: ["Website Cost", "India", "Small Business", "Pricing"],
    coverImage: "/images/blog/website-development-cost-india.jpg",
    relatedPosts: [14, 17, 23],
    relatedServices: [
      { label: "Website Development", path: "/services/website-development" },
      { label: "E-commerce Development", path: "/services/ecommerce-development" },
      { label: "Website in Marathi", path: "/mr/website-whatsapp" },
    ],
    officialReferences: [
      { name: "Upbracket", url: "https://upbracket.com/blog/website-making-cost-in-india" },
      {
        name: "Eversil Tech Solutions",
        url: "https://www.eversiltechsolutions.com/insights/website-development-cost-in-india",
      },
      { name: "Digital Pritam", url: "https://www.digitalpritam.in/website-development-cost-india/" },
      {
        name: "Apricorn Solutions",
        url: "https://www.apricornsolutions.com/blog/website-development-cost-india-2026",
      },
      {
        name: "FactoryJet (online stores)",
        url: "https://factoryjet.com/blog/ecommerce-website-development-cost-india",
      },
      {
        name: "Google: do you need an SEO?",
        url: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo",
      },
    ],
  },
  {
    id: 26,
    title: "GST Invoice Format and Rules: What Every Bill Must Contain in India",
    slug: "gst-invoice-format-rules-india",
    category: "business-automation",
    excerpt:
      "The details a GST invoice needs under Rule 46, with a filled example, HSN digits, invoice numbers, copies, time limits, e-invoicing and the mistakes to avoid.",
    content: `
A GST invoice must show who sold, who bought, what was sold, and how much tax was charged at which rate. The full list is in **Rule 46 of the CGST Rules**. No official design is required, so you can choose your own layout as long as every detail is there.

This guide turns the rule into plain language, with an example. To make an invoice right away, use the free [GST invoice generator](/tools/gst-invoice-generator).

## The details every GST invoice needs

| Detail | What to write |
| --- | --- |
| Seller | Name, address and GSTIN |
| Invoice number | Up to 16 characters, in sequence, used only once in a financial year |
| Date | The date of issue |
| Buyer | Name, address and GSTIN, if the buyer is registered |
| HSN or SAC code | The code of the goods or service |
| Description | What was sold |
| Quantity and unit | For goods, for example 10 pcs or 2.5 kg |
| Total value | Quantity × price |
| Taxable value | The value after any discount |
| Tax rate and amount | CGST and SGST, or IGST, each on its own line |
| Place of supply | With the name of the state, for a sale to another state |
| Delivery address | If it is different from the place of supply |
| Reverse charge | Whether the buyer must pay the tax |
| Signature | Of the seller or an authorised person |

An electronic invoice issued under the Information Technology Act does not need a signature.

## A filled example

A shop in Kolhapur sells ten shirts to a registered shop in Pune. Both are in Maharashtra, so the tax is split into CGST and SGST.

| Line | Amount |
| --- | --- |
| 10 cotton shirts × ₹500 | ₹5,000.00 |
| Discount | ₹200.00 |
| **Taxable value** | **₹4,800.00** |
| CGST 2.5% | ₹120.00 |
| SGST 2.5% | ₹120.00 |
| **Invoice total** | **₹5,040.00** |

If the buyer were in Goa, the bill would show one line, IGST 5% = ₹240.00. The total stays the same.

The rate in this example is 5%. Check the correct rate for your own product, because it depends on the HSN code and sometimes on the price. The [GST calculator](/tools/gst-calculator) shows the split for any rate.

## Bills to customers without a GST number

- **₹50,000 or more:** write the customer's name and address, the delivery address, and the state with its code.
- **Below ₹50,000:** these details are needed only if the customer asks for them on the bill.
- **Below ₹200:** you do not have to give a separate invoice if the customer does not want one. Make one combined invoice for all such sales at the end of each day.

## Invoice numbers

The number can contain letters, digits, a hyphen (-) and a slash (/). It must run in sequence and may not be longer than 16 characters.

\`26-27/0001\` is a good pattern. It has 10 characters, shows the financial year and can restart each April. If you have two shops, give each its own series, such as \`KOP/26-27/0001\` and \`PUN/26-27/0001\`.

**Do not delete an invoice to correct it.** A gap in the numbers leads to questions. Cancel it and keep a record, or issue a credit note.

## How many HSN digits do you need?

| Yearly turnover | HSN digits |
| --- | --- |
| Up to ₹5 crore | 4 |
| Above ₹5 crore | 6 |

Businesses with a turnover up to ₹5 crore may leave the code out on bills to unregistered customers. Services use SAC codes, which start with 99.

## When to issue the invoice, and how many copies

**Goods:** before or at the time the goods leave your shop or are handed over.

**Services:** within 30 days of providing the service. Banks, insurers and other financial companies have 45 days.

Rule 48 also describes the copies:

- **Goods, three copies:** original for the buyer, duplicate for the transporter, triplicate for you.
- **Services, two copies:** original for the buyer, duplicate for you.

## Is e-invoicing required for you?

E-invoicing means that your software sends the invoice to a government portal, which returns a reference number (IRN) and a signed QR code. At the time of writing it is required for B2B invoices of businesses with a turnover above **₹5 crore** in any financial year since 2017-18. A lower limit has been discussed, so check the current rule with your accountant.

If it applies to you, an ordinary PDF is **not** a valid invoice, and your customer may not be able to claim the tax. If it does not apply to you, a normal invoice is fine.

## Tax invoice, bill of supply and the others

| Document | Use it when |
| --- | --- |
| Tax invoice | You are registered and sell taxable goods or services |
| Bill of supply | You sell only exempt items or use the composition scheme. No tax is shown |
| Credit note | You charged too much, or goods came back |
| Debit note | You charged too little |
| Receipt voucher | You received an advance |
| Ordinary bill | You are not registered. **You must not charge GST** |

You need to register once your yearly turnover crosses ₹40 lakh for goods or ₹20 lakh for services in most states. The limits are lower in some states, and some businesses must register from the first sale. Ask an accountant if you are near the limit.

## Seven common mistakes

1. **Wrong tax type.** CGST and SGST on a sale to another state, or IGST inside your own state.
2. **A wrong digit in the buyer's GSTIN.** The buyer does not see your invoice in their account and cannot claim the credit. Use the [GST number validator](/tools/gst-number-validator) first.
3. **Tax on the price before the discount.** The discount comes off first.
4. **The same number twice**, often because two people bill from two copies of a spreadsheet.
5. **An old rate.** The main rates changed on 22 September 2025, so check old price lists and templates.
6. **Charging GST without a registration.**
7. **No backup.** You have to keep invoices for years, and a broken phone is no excuse.

## When a form is no longer enough

An online form is fine for a few invoices a week. When you repeat the same customers and items every day, billing software saves time and prevents most of the mistakes above, because it numbers invoices, remembers GSTINs and reduces the stock by itself. Our guide to [billing software and spreadsheets](/blog/retail-billing-stock-control-software-vs-spreadsheets) helps you decide.

> This guide gives general information and is not tax advice. For your own case, ask a chartered accountant or GST practitioner.
`,
    author: TEAM,
    date: "December 23, 2026",
    tags: ["GST", "Invoice", "Billing", "Small Business"],
    coverImage: "/images/blog/gst-invoice-format-rules-india.jpg",
    relatedPosts: [21, 19, 25],
    relatedServices: [
      { label: "Free GST Invoice Generator", path: "/tools/gst-invoice-generator" },
      { label: "GST Calculator", path: "/tools/gst-calculator" },
      { label: "Custom Billing Software", path: "/services/custom-software-development" },
    ],
    officialReferences: [
      { name: "CGST Rule 46: invoice details", url: "https://gstzen.in/a/tax-invoice-cgst-rule-46.html" },
      {
        name: "CGST Rule 47: time limit",
        url: "https://gstzen.in/a/time-limit-for-issuing-tax-invoice-cgst-rule-47.html",
      },
      {
        name: "CGST Rule 48: copies and e-invoices",
        url: "https://gstzen.in/a/manner-of-issuing-invoice-cgst-rule-48.html",
      },
      { name: "GST portal", url: "https://www.gst.gov.in/" },
    ],
  },
  {
    id: 27,
    title: "Wage Slip Format in 2026: Form V With a Filled Example",
    slug: "wage-slip-format-form-v-2026",
    category: "business-automation",
    excerpt:
      "What a wage slip must show in 2026, a filled Form V example, payment dates, the registers to keep and the fines for small employers.",
    content: `
A wage slip now has a fixed list of details. In Maharashtra and under the central rules it is called **Form V**, and nearly every employer has to give one, on or before the day the wages are paid. There is no exception for a small shop.

The design is up to you. Paper, PDF and email are all fine, as long as every detail is there. To make one now, use the free [salary slip generator](/tools/salary-slip-generator).

## What changed, and when

- **21 November 2025:** the Code on Wages, 2019 came into force across India. Section 50 says that every employer must issue wage slips.
- **8 May 2026:** the central government published its final rules with Form V. They apply to central government bodies, railways, mines, banks, insurance, telecom and similar work.
- **5 November 2026:** Maharashtra published its own rules, in force from the same day. They apply to most private shops, offices and factories in the state.

If your business is in another state, look up the wage rules of that state. The duty to give a slip comes from the Code and applies everywhere, but the form can differ.

## A filled Form V

This example is a full month. The employee has a basic wage of ₹14,000, DA of ₹2,000 and HRA of ₹4,000, and worked 6 hours of overtime.

| No. | Detail | Example |
| --- | --- | --- |
| | Date of issue | 5 December 2026 |
| | Establishment and address | Your business name and address |
| | Period | November 2026 |
| 1 | Name of employee | Name as in the bank account |
| 2 | Father's, mother's or spouse's name | Name |
| 3 | Designation | Sales assistant |
| 4 | UAN | 12 digits, if the employee is in PF |
| 5 | Bank account number | Account the wages go to |
| 6 | Wage period | 1 to 30 November 2026 |
| 7 | Rate of wages | Basic ₹14,000, DA ₹2,000, HRA ₹4,000 |
| 8 | Attendance or units of work | 30 paid days |
| 9 | Overtime wages | ₹923 |
| 10 | **Gross wages** | **₹20,923** |
| 11 | Deductions | PF ₹1,920, ESI ₹120, professional tax ₹200 |
| 12 | **Net wages paid** | **₹18,683** |

**How the numbers are made**

- **Overtime:** ₹16,000 ÷ 26 days ÷ 8 hours = ₹76.92 for an hour. Twice that, for 6 hours, is ₹923. The example uses basic and DA as the normal rate.
- **PF:** 12% of basic and DA, ₹16,000.
- **ESI:** 0.75% of ₹16,000.
- **Professional tax:** ₹200 is the usual monthly amount in Maharashtra for men who earn above ₹10,000. For women it starts above ₹25,000.

The employer pays a share of PF and ESI too. That share is never taken from the wages.

**Two details people miss**

- **Unpaid leave:** write the paid days and the wages for those days. Do not write the full salary and then a big deduction.
- **Signature:** a slip on paper needs the signature of the employer or the person in charge of pay. Form V asks for it when the records are kept on paper.

## When must wages be paid?

| Paid by the | Last moment |
| --- | --- |
| Day | End of the shift |
| Week | Last working day of the week |
| Fortnight | Second day after the fortnight |
| Month | 7th day of the next month |

When somebody resigns or is dismissed, the wages due must be paid **within two working days**. Many small employers still wait for the next salary day. That is too late now, so prepare the final slip before the last working day.

## What you may take off the wages

Only the deductions named in section 18 of the Code are allowed. The common ones are absence, advances, PF, ESI, professional tax, income tax and housing given by the employer.

- **All deductions together may not be more than half of the wages** in one month. A bigger advance has to be spread over more months.
- **For damage or lost money** you must first write to the employee, explain the amount and give 7 days to answer. Without that, you may not take it off.

## Overtime, hours and the weekly day off

- A normal working day is 8 hours for daily wages. For monthly wages the week may not be longer than 48 hours.
- Overtime is paid at no less than **twice** the normal rate, for employees whose minimum wage is fixed under the Code.
- Everybody gets one day of rest a week, normally Sunday. Nobody may work more than 10 days in a row without a full day off.

## Registers and papers to keep in Maharashtra

| Paper | What it is |
| --- | --- |
| Form I | Employee register |
| Form IV | Register of wages, overtime, fines and deductions |
| Form V | The wage slip for each employee |
| Form VII | Nomination: who gets unpaid wages if the employee dies |
| Form IX | Attendance register |
| Notice | Wage rates, wage period, and the day and time of payment, on the notice board |

Registers can be electronic. Keep them for 5 years after the last entry.

## What are the fines?

| What went wrong | First time |
| --- | --- |
| Paying less than is due | Fine up to ₹50,000 |
| Breaking another rule, such as giving no wage slip | Fine up to ₹20,000 |
| Missing or poor records | Fine up to ₹10,000 |

For a missing slip or poor records, the inspector must first give you a written direction and time to put it right. If you do, there is no court case. This chance does not come again when the same thing is repeated within 5 years.

## A simple routine for a small employer

1. Write down attendance every day. A shared sheet is enough to start.
2. On the last day of the month, count paid days, overtime hours and advances.
3. Make the slips, for example with the [salary slip generator](/tools/salary-slip-generator).
4. Pay by bank transfer before the 7th and send each slip as a PDF.
5. Save the slips and the register in one folder for each month.

With more than about ten employees, this takes hours every month and mistakes creep in. Then a small [attendance and payroll system](/services/custom-software-development) is worth a look.

## Who does not need to give a slip?

Only an employer with up to five people for farm work or for work in the home. The Code still asks for proof that the wages were paid.

> This guide gives general information and is not legal advice. We read the official texts on 24 December 2026. For your own case, ask a labour law consultant or your accountant.
`,
    author: TEAM,
    date: "December 24, 2026",
    tags: ["Wage Slip", "Payroll", "Labour Codes", "Small Business"],
    coverImage: "/images/blog/wage-slip-format-form-v-2026.jpg",
    relatedPosts: [26, 21, 25],
    relatedServices: [
      { label: "Free Salary Slip Generator", path: "/tools/salary-slip-generator" },
      { label: "Amount in Words Converter", path: "/tools/amount-in-words" },
      { label: "Custom Payroll Software", path: "/services/custom-software-development" },
    ],
    officialReferences: [
      {
        name: "Maharashtra Wage Rules, 2026 (Gazette, PDF)",
        url: "https://labour.maharashtra.gov.in/sites/default/files/2026-11/maharashtra-wage-rules-2026-final.pdf",
      },
      {
        name: "PRS Legislative Research: central wage rules, 2026 (PDF)",
        url: "https://prsindia.org/files/bills_acts/bills_parliament/2026/Wages_Rules_2026.pdf",
      },
      {
        name: "Code on Wages, section 17: time of payment",
        url: "https://www.advocatekhoj.com/library/bareacts/codeonwages/17.php",
      },
      {
        name: "Code on Wages, section 18: deductions",
        url: "https://www.advocatekhoj.com/library/bareacts/codeonwages/18.php",
      },
      {
        name: "Code on Wages, section 50: records and wage slips",
        url: "https://www.advocatekhoj.com/library/bareacts/codeonwages/50.php",
      },
      {
        name: "Code on Wages, section 54: penalties",
        url: "https://www.advocatekhoj.com/library/bareacts/codeonwages/54.php",
      },
    ],
  },
];
