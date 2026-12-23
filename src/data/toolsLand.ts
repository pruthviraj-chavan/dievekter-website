import type { ToolInfo } from "./tools";

const UPDATED = "2026-12-23";

const SERVICES = [
  { label: "Websites for Property and Builders", path: "/services/website-development" },
  { label: "Custom Software", path: "/services/custom-software-development" },
];

export const LAND_TOOLS: ToolInfo[] = [
  {
    slug: "land-area-converter",
    name: "Guntha and Land Area Converter",
    title: "Guntha to Sq Ft, Acre & Hectare Converter",
    description:
      "1 guntha is 1,089 square feet. Convert guntha, acre, hectare, are, square feet and square metres, or work out a plot from its length and width.",
    category: "land",
    summary: "Convert guntha, acre, hectare, are, square feet and square metres.",
    intro:
      "Type an area once and see it in every unit used for land in Maharashtra. You can also start from the length and width of a plot.",
    updated: UPDATED,
    guide: `
## 1 guntha in every unit

One guntha is a square of 33 feet by 33 feet, so it is exactly **1,089 square feet**.

| 1 guntha (गुंठा) is | Exact or rounded |
| --- | --- |
| 1,089 square feet | Exact |
| 121 square yards (gaj) | Exact |
| 101.17 square metres | Rounded |
| 1.0117 are (R) | Rounded |
| 0.025 acre | Exact, 40 guntha make 1 acre |
| 0.010117 hectare | Rounded |

## Guntha to square feet table

| Guntha | Square feet | Square metres | Acre |
| --- | --- | --- | --- |
| 1 | 1,089 | 101.17 | 0.025 |
| 2 | 2,178 | 202.34 | 0.05 |
| 3 | 3,267 | 303.51 | 0.075 |
| 5 | 5,445 | 505.86 | 0.125 |
| 10 | 10,890 | 1,011.71 | 0.25 |
| 20 | 21,780 | 2,023.43 | 0.5 |
| 40 | 43,560 | 4,046.86 | 1 |

## Acre and hectare

- **1 acre** = 40 guntha = 43,560 square feet = 4,046.86 square metres = 0.4047 hectare
- **1 hectare** = 100 are = 10,000 square metres = 98.84 guntha = 2.471 acre

## Guntha and are are not the same

This is the mistake that costs money. A guntha is 1,089 square feet. An are, written as **R** or **आर** on a 7/12 extract, is 100 square metres, which is about 1,076 square feet. The two are so close that people use one word for both.

On a big plot the gap adds up. 40 guntha is 43,560 square feet, but 40 R is only 43,056. That is 504 square feet less. At ₹1,000 a square foot, it is a difference of about ₹5 lakh.

If your number comes from a 7/12, use the [7/12 area calculator](/tools/7-12-area-calculator). It reads hectare, are and square metre the way they are printed.

## Common plot sizes in guntha

| Plot | Square feet | Guntha |
| --- | --- | --- |
| 20 × 30 ft | 600 | 0.55 |
| 30 × 40 ft | 1,200 | 1.1 |
| 40 × 60 ft | 2,400 | 2.2 |
| 50 × 100 ft | 5,000 | 4.59 |

For any other size, choose **Length and width** in the calculator.

## Comparing prices

One seller quotes a rate per guntha and another a rate per square foot. Type the total price in the last box and the calculator shows the rate per square foot, per guntha and per acre, so you compare like with like.

## Where the numbers come from

One foot is defined as exactly 0.3048 metre. Every result here is worked out from that definition and not from a rounded factor, so the numbers stay right on large areas too.

This page is a calculator and not a land record. For a sale or a loan, use the area on the [official 7/12 extract](https://bhulekh.mahabhumi.gov.in/) and a government measurement.
`,
    faqs: [
      {
        question: "How many square feet is 1 guntha?",
        answer:
          "1 guntha is 1,089 square feet. It is a square with sides of 33 feet, and 33 × 33 = 1,089.",
      },
      {
        question: "How many guntha make 1 acre?",
        answer:
          "40 guntha make 1 acre. One acre is 43,560 square feet, and 43,560 ÷ 1,089 = 40.",
      },
      {
        question: "How many acres are in 1 hectare?",
        answer:
          "1 hectare is about 2.471 acres, or 98.84 guntha. A hectare is 10,000 square metres and an acre is 4,046.86 square metres.",
      },
      {
        question: "Why is bigha not in the list?",
        answer:
          "A bigha has a different size in almost every state, and sometimes in every district. A converter that shows a single number for it is wrong for most people. Ask how many square feet one bigha has in your area, multiply it by your number of bigha, and convert the square feet here.",
      },
      {
        question: "Is a guntha the same in Maharashtra and Karnataka?",
        answer:
          "Yes. Both use 1,089 square feet and 40 to an acre. In Karnataka it is usually spelt gunta.",
      },
    ],
    related: ["7-12-area-calculator", "brass-calculator", "concrete-calculator", "amount-in-words"],
    services: SERVICES,
  },
  {
    slug: "7-12-area-calculator",
    name: "7/12 Area Calculator (सातबारा क्षेत्र)",
    title: "7/12 Area Calculator: Hectare, Are to Guntha",
    description:
      "Type the area as it is printed on a 7/12 extract (हे. आर. चौ.मी.) and get guntha, acre and square feet, with pot kharaba and equal shares.",
    category: "land",
    summary: "Turn the हे. आर. चौ.मी. area on a 7/12 into guntha, acre and square feet.",
    intro:
      "A 7/12 extract gives the area in hectare, are and square metre. Copy the three numbers and see the land in guntha, acre and square feet.",
    updated: UPDATED,
    guide: `
## How to read the area on a 7/12

The area on a Maharashtra 7/12 (सातबारा उतारा) is printed as three numbers: **हे. आर. चौ.मी.**, which means hectare, are and square metre.

Take **0.40.50** as an example:

| Printed | Unit | In square metres |
| --- | --- | --- |
| 0 | Hectare, 10,000 sq m each | 0 |
| 40 | Are (R), 100 sq m each | 4,000 |
| 50 | Square metre | 50 |
| **Total** | | **4,050** |

4,050 square metres is 40.03 guntha, a little over 1 acre, or about 43,594 square feet.

## Three mistakes people make

1. **Reading are as guntha.** 40 R is not 40 guntha. It is 39.54 guntha. One are is 1,076 square feet and one guntha is 1,089.
2. **Reading the number as a decimal acre.** 1.20 is 1 hectare and 20 are, which is almost 3 acres and not 1.2 acres.
3. **Forgetting pot kharaba.** Read the next part before you agree on a price.

## What is pot kharaba?

Pot kharaba (पोटखराब) is land inside the plot that cannot be farmed, such as rock, a stream, a ditch or a road. The extract shows it on its own line, marked (ब), below the cultivable area, marked (अ). The total is both together.

Fill in both lines and the calculator shows the total and also the area without pot kharaba. When you buy, ask which of the two the price is based on.

## Quick table

| On the 7/12 | Guntha | Acre and guntha | Square feet |
| --- | --- | --- | --- |
| 0.01.00 | 0.99 | 0.99 guntha | 1,076 |
| 0.10.00 | 9.88 | 9.88 guntha | 10,764 |
| 0.20.00 | 19.77 | 19.77 guntha | 21,528 |
| 0.40.00 | 39.54 | 39.54 guntha | 43,056 |
| 1.00.00 | 98.84 | 2 acre 18.84 guntha | 1,07,639 |
| 2.00.00 | 197.68 | 4 acre 37.68 guntha | 2,15,278 |

## Equal shares

If brothers and sisters own the land in equal parts, type the number of shares and see what one share comes to. This is only arithmetic. The real share of each person depends on the entries in the record and on any partition deed.

## मराठीत: सातबारावरील क्षेत्र कसे वाचावे?

सातबारा उताऱ्यावर क्षेत्र हेक्टर, आर आणि चौरस मीटर या तीन आकड्यांत लिहिलेले असते. उदाहरणार्थ, ०.४०.५० म्हणजे ० हेक्टर, ४० आर आणि ५० चौरस मीटर. हे एकूण ४,०५० चौरस मीटर, म्हणजे सुमारे ४०.०३ गुंठे होतात.

- १ हेक्टर = १०० आर = ९८.८४ गुंठे
- १ आर = १०० चौरस मीटर = ०.९९ गुंठा
- १ गुंठा = १,०८९ चौरस फूट = १०१.१७ चौरस मीटर
- १ एकर = ४० गुंठे = ४३,५६० चौरस फूट

आर आणि गुंठा एकच नाहीत. व्यवहार करताना हा फरक लक्षात ठेवा.

## Where to get the official extract

- [Mahabhulekh](https://bhulekh.mahabhumi.gov.in/) shows a 7/12 free of charge, for information only.
- [Digital Satbara](https://digitalsatbara.mahabhumi.gov.in/) gives a digitally signed copy for official use, for a small fee.

A 7/12 is a revenue record. Before you buy land, also have the title checked by a lawyer and the plot measured.
`,
    faqs: [
      {
        question: "What does 0.40.50 mean on a 7/12?",
        answer:
          "It means 0 hectare, 40 are and 50 square metres. Together that is 4,050 square metres, or about 40.03 guntha.",
      },
      {
        question: "What does H.R. or हे.आर. mean?",
        answer:
          "हे. is hectare, 10,000 square metres. आर or R is are, 100 square metres. 100 are make 1 hectare.",
      },
      {
        question: "Is 1 R equal to 1 guntha?",
        answer:
          "No. 1 R is 100 square metres, about 1,076 square feet. 1 guntha is 1,089 square feet. The difference is about 13 square feet for each guntha.",
      },
      {
        question: "Are the numbers I type sent anywhere?",
        answer:
          "No. The calculation runs in your browser. We do not receive the area you type and we do not look up any land record.",
      },
    ],
    related: ["land-area-converter", "brass-calculator", "amount-in-words", "concrete-calculator"],
    services: SERVICES,
  },
  {
    slug: "brass-calculator",
    name: "Brass Calculator for Sand and Stone",
    title: "Brass Calculator: Sand & Stone in CFT, m³",
    description:
      "1 brass is 100 cubic feet. Measure a truck, trolley or heap and get brass, cft, cubic metres, weight and cost for sand, khadi, murum or bricks.",
    category: "land",
    summary: "Measure a truck or heap of sand or stone in brass, cft and m³.",
    intro:
      "Type the inside length, width and height of the truck or trolley and see how many brass you really received, and what it should cost.",
    updated: UPDATED,
    guide: `
## What is 1 brass?

In Maharashtra, sand, khadi, murum and soil are sold by the brass (ब्रास). **1 brass is 100 cubic feet.**

| 1 brass is | |
| --- | --- |
| 100 cubic feet (cft) | Exact |
| 2.83 cubic metres | Rounded |
| About 4.5 tonnes of dry sand | Depends on the material and on how wet it is |

The other way round, 1 cubic metre is 35.31 cft, or 0.353 brass.

## How to measure a truck

1. Measure the **inside** of the body, not the outside.
2. Measure the length, the width and the height of the material. If the top is not level, have it levelled first, or measure the height in a few places and take the average.
3. Multiply the three numbers in feet and divide by 100.

**Example:** a trolley of 10 ft × 6 ft, filled to 2 ft, holds 120 cft. That is 1.2 brass.

| Length × width × height | cft | Brass |
| --- | --- | --- |
| 10 × 5 × 2 ft | 100 | 1 |
| 10 × 6 × 2 ft | 120 | 1.2 |
| 12 × 7 × 2.5 ft | 210 | 2.1 |
| 14 × 7.5 × 3 ft | 315 | 3.15 |

Six inches are 0.5 ft and three inches are 0.25 ft.

## How buyers lose material

- **A heaped top.** A truck that looks full in the middle can be low at the sides.
- **Damp sand.** Damp sand takes up more space than dry sand, often by a fifth or more. You pay for air. Very wet and very dry sand take up less.
- **Settling on the road.** The load goes down during the drive. Agree before the first trip whether you measure at the quarry or at your site.
- **Buying by "one truck".** Truck bodies differ. Write the number of brass on the order and on the challan.

## Brass for area

For plastering, painting and tiling, many contractors also say brass, but then they mean **100 square feet** of surface. Ask which one the rate is for. This calculator is for volume.

## Weight

The calculator multiplies the volume by 1,600 kg for each cubic metre, a common value for loose, dry sand. Crushed stone is in the same range, and wet material is heavier. Change the number if your supplier gives you a better one. Use a weighbridge when you pay by the tonne.

Need the amount for a slab? The [concrete calculator](/tools/concrete-calculator) gives sand and stone in brass and cement in bags.
`,
    faqs: [
      {
        question: "How many cubic feet are in 1 brass?",
        answer: "1 brass is 100 cubic feet, which is 2.83 cubic metres.",
      },
      {
        question: "How many brass are in 1 cubic metre?",
        answer: "1 cubic metre is 35.31 cubic feet, so it is 0.353 brass.",
      },
      {
        question: "How many tonnes is 1 brass of sand?",
        answer:
          "About 4.5 tonnes for loose, dry sand. Wet sand is heavier, so the weight can be clearly higher. Only a weighbridge gives the exact number.",
      },
      {
        question: "Can I use this for bricks?",
        answer:
          "You can measure a stack in cubic feet, but bricks are sold by number. Count them and check for broken ones.",
      },
    ],
    related: ["concrete-calculator", "land-area-converter", "delivery-challan-generator", "purchase-order-generator"],
    services: SERVICES,
  },
  {
    slug: "concrete-calculator",
    name: "Concrete and Cement Calculator",
    title: "Concrete Calculator: Cement Bags, Sand in Brass",
    description:
      "Cement bags, sand and khadi for a slab, beam, footing or round column. M20, M15 and M10 mixes, in feet or metres, with quantities in cft and brass.",
    category: "land",
    summary: "Cement bags, sand and stone for a slab, beam, footing or column.",
    intro:
      "Type the size of the slab or column and see how much cement, sand and stone to order. Sand and stone are shown in cubic feet and in brass.",
    updated: UPDATED,
    guide: `
## Material for 1 cubic metre of concrete

These are the quantities for 1 m³ (35.31 cft) of finished concrete, without waste:

| Grade | Cement : sand : stone | Cement bags | Sand | Stone |
| --- | --- | --- | --- | --- |
| M20 | 1 : 1.5 : 3 | 8.06 | 14.8 cft | 29.7 cft |
| M15 | 1 : 2 : 4 | 6.34 | 15.5 cft | 31.1 cft |
| M10 | 1 : 3 : 6 | 4.44 | 16.3 cft | 32.6 cft |
| M7.5 | 1 : 4 : 8 | 3.41 | 16.7 cft | 33.5 cft |
| M5 | 1 : 5 : 10 | 2.77 | 17 cft | 34 cft |

## A worked example

A slab of 20 × 15 feet, 5 inches thick, in M20:

1. **Volume:** 20 × 15 × 5 ÷ 12 = 125 cft, or 3.54 m³.
2. **Extra for waste:** 5% more makes 3.72 m³.
3. **Loose material:** 3.72 × 1.54 = 5.72 m³. Loose cement, sand and stone shrink when they are mixed, so you need about 54% more than the finished volume.
4. **One part:** 5.72 ÷ 5.5 = 1.04 m³, because 1 + 1.5 + 3 = 5.5.
5. **Cement:** 1.04 m³ × 1,440 kg ÷ 50 kg = **30 bags**.
6. **Sand:** 1.5 parts = 55 cft, or 0.55 brass. **Stone:** 3 parts = 110 cft, or 1.1 brass.

## Which grade do you need?

- **M20** is the lowest grade that the Indian standard IS 456 allows for reinforced concrete, which means anything with steel in it: slabs, beams and columns. Near the sea, or where the engineer asks for more, a higher grade is needed.
- **M15** is used for plain concrete without steel, such as a floor base.
- **M10 and M7.5** are used as a level layer under footings.

The engineer's drawing decides, not this page.

## Why there is no M25 here

Mixing by fixed parts is allowed only up to M20. For M25 and above the standard asks for a **design mix**, worked out by a laboratory for your own sand and stone. Order it as ready-mix concrete or ask your engineer for the recipe.

## Water decides the strength

More water makes concrete easier to pour and weaker for ever. IS 456 sets the most you may add for each 50 kg bag: 30 litres for M20, 32 for M15 and 34 for M10. Damp sand already brings water with it, so start with less.

After pouring, keep the concrete wet for at least 7 days with ordinary cement, or 10 days in dry and hot weather or with blended cement such as PPC.

## What is not included

Steel, shuttering, labour and plaster are not part of the result. The dry volume of 1.54 is the usual site figure. Some engineers use 1.52 or 1.57, which changes the result by about 2%.

Buying the sand? Check each truck with the [brass calculator](/tools/brass-calculator).

Source: [IS 456:2000, Plain and Reinforced Concrete](https://law.resource.org/pub/in/bis/S03/is.456.2000.pdf).
`,
    faqs: [
      {
        question: "How many bags of cement are needed for 1 cubic metre of M20?",
        answer:
          "About 8 bags of 50 kg (8.06 by calculation). Add 3% to 5% for waste.",
      },
      {
        question: "How many cement bags does a 1,000 square foot slab need?",
        answer:
          "At 5 inches thick, the volume is 417 cft or 11.8 m³. In M20 that is about 95 bags, or 100 bags with 5% for waste. Beams and columns come on top.",
      },
      {
        question: "What is the ratio for M20 concrete?",
        answer: "1 part cement, 1.5 parts sand and 3 parts stone, measured by volume.",
      },
      {
        question: "How many cubic feet are in one bag of cement?",
        answer:
          "About 1.23 cubic feet, or 35 litres, for a 50 kg bag. This is why a measuring box of that size is used on site.",
      },
    ],
    related: ["brass-calculator", "land-area-converter", "purchase-order-generator", "7-12-area-calculator"],
    services: SERVICES,
  },
];
