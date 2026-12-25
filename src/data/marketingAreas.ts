// Campaign audiences, not branch addresses. The examples describe possible work, not past results.
export type MarketingArea = {
  path: `/digital-marketing-${string}`;
  name: string;
  description: string;
  intro: string;
  example: string;
  services: [slug: string, action: string][];
  question: string;
  answer: string;
};

export const MARKETING_AREAS: MarketingArea[] = [
  {
    path: "/digital-marketing-lalganj-raebareli",
    name: "Lalganj, Raebareli",
    description: "Explore digital marketing for shops in Lalganj, Raebareli. Connect local SEO, product pages and WhatsApp so shoppers can check stock before visiting.",
    intro: "Someone who hears about your shop still needs to know where to go and whether you have what they need. We can connect your Google listing, website and WhatsApp so customers can check before making the trip.",
    example: "From stock checks to store visits",
    services: [
      ["seo", "Check that your map pin points to the customer entrance. Use Lalganj and Raebareli together in the address so visitors can distinguish the town from other places with the same name."],
      ["website-development", "Group products by the names shoppers use on calls. Add a photo, model or size, and a directions link next to the details of each range."],
      ["whatsapp-marketing", "Open a chat with the product name already filled in. A staff member can confirm the variant, price and pickup time without asking the shopper to repeat the search."],
    ],
    question: "How can I tell if online enquiries lead to shop visits?",
    answer: "Keep a short list of stock checks and mark which items customers collected. Compare pickups with messages and direction requests. A tap on the map alone does not confirm that someone visited your Lalganj shop.",
  },
  {
    path: "/digital-marketing-raebareli",
    name: "Raebareli",
    description: "Plan digital marketing for a Raebareli training centre with course pages, local SEO and enquiry tracking from first question to counselling appointment.",
    intro: "For a training centre, the useful enquiry is about a particular course, batch or fee. We help Raebareli businesses organise this information online and give prospective students a clear way to speak to a counsellor.",
    example: "From course searches to admissions",
    services: [
      ["seo", "Use the course name, teaching format and Raebareli location to answer specific searches. Distinguish classroom courses from options students can take online."],
      ["website-development", "Put eligibility, fees, duration and the next confirmed start date on the course page. Let a student request a call about that course without starting again on a general form."],
      ["lead-generation", "Record the selected course and preferred batch with each enquiry. Track counselling calls, campus visits and enrolments separately to see where applicants need more information."],
    ],
    question: "Should I advertise across Raebareli or just near the centre?",
    answer: "For classroom batches, ask current students how far they can travel at the scheduled time. Test that area first. Keep online courses in a separate campaign so distance does not distort your comparison of enrolment costs.",
  },
  {
    path: "/digital-marketing-bighapur",
    name: "Bighapur",
    description: "Explore digital marketing for Bighapur service businesses. Use local SEO, mobile service pages and WhatsApp to check coverage and arrange repair visits.",
    intro: "When you travel to customers, the first question is often whether you can reach them. We help service providers explain which areas around Bighapur they cover and collect the details needed to arrange a visit.",
    example: "Booking a repair visit",
    services: [
      ["seo", "Describe the repair jobs you accept and the places you actually travel to. Keep the service area on your business profile consistent with your website."],
      ["website-development", "Give each repair category a short mobile page with common faults, visit charges where applicable and a clear call button. Explain what can be assessed before a visit."],
      ["whatsapp-marketing", "Ask for the locality, equipment model and a short description of the fault. Confirm the travel charge and time window before sending a technician."],
    ],
    question: "How do I avoid calls for jobs outside Bighapur?",
    answer: "Show coverage before the booking button and ask for the customer’s locality first. Record enquiries declined because of distance. Use that list to adjust the areas named on the page and the locations included in paid ads.",
  },
  {
    path: "/digital-marketing-unnao",
    name: "Unnao",
    description: "Explore digital marketing in Unnao for made-to-order products. Pair search-friendly project pages with visual ads and forms that capture quote details.",
    intro: "A buyer asking for custom furniture needs more than a gallery. We can help an Unnao workshop show material choices, explain the order process and gather enough information to prepare a useful estimate.",
    example: "From project photos to quotes",
    services: [
      ["website-development", "Build a page for each product range with real examples, dimensions and finishes. Explain whether the buyer needs a site measurement and what delivery or fitting includes."],
      ["meta-ads", "Show one finished piece per ad and link to the matching product page. Separate customers looking for made-to-order work in Unnao from buyers looking for ready stock."],
      ["lead-generation", "Ask for approximate dimensions, material preference and delivery locality. Give the person preparing estimates a list of requests that still need measurements or photos."],
    ],
    question: "What if every order needs a different price?",
    answer: "Explain which choices affect the quote, such as finish, size, transport and installation. If a fixed price would mislead a buyer, show how to request an estimate instead. Compare the number of quotes sent with orders accepted.",
  },
  {
    path: "/digital-marketing-kanpur",
    name: "Kanpur",
    description: "Plan digital marketing for a Kanpur supplier. Use product SEO, wholesale catalogues and quote forms to collect specifications and quantities from buyers.",
    intro: "A wholesale buyer looking for a supplier in Kanpur may already know the specification and quantity. We help buyers find the right product range and send a clear request for a quotation to your sales team.",
    example: "Handling bulk purchase enquiries",
    services: [
      ["seo", "Organise catalogue pages around product names, grades and uses. Explain which products are available for bulk orders and whether you offer collection in Kanpur or dispatch elsewhere."],
      ["website-development", "Display specifications in a readable table and keep the product code attached to the quote button. Add minimum quantities and packing units only where they apply."],
      ["lead-generation", "Collect quantity, delivery destination and required date. Sort requests into retail and wholesale before assigning them to a sales contact, then track quotes and purchase orders."],
    ],
    question: "Should wholesale and retail buyers use the same form?",
    answer: "They can share the same catalogue. Give individual buyers a simple purchase or contact option, and ask bulk buyers for order details. Compare the two enquiry types separately so a large number of small orders does not hide missed wholesale requests.",
  },
  {
    path: "/digital-marketing-fatehpur",
    name: "Fatehpur",
    description: "Explore digital marketing for event services in Fatehpur. Connect local search, a photo portfolio and WhatsApp to handle dates, venues and booking requests.",
    intro: "For a photographer or event team, a useful conversation starts with the date and venue. We can connect the work you share online with a simple availability check for customers planning an event in Fatehpur.",
    example: "Turning portfolios into booking requests",
    services: [
      ["seo", "Describe the events you cover and how travel around Fatehpur affects a booking. Link each service to a relevant gallery rather than sending every visitor to the same photo feed."],
      ["social-media", "Build a short sequence around one event, using images you have permission to publish. Explain which parts of the day the package covered and how to ask about a date."],
      ["whatsapp-marketing", "Start the message with fields for event date, venue area and hours of coverage. Check the calendar before sharing options, and distinguish tentative dates from confirmed bookings."],
    ],
    question: "How can I compare enquiries from search and social media?",
    answer: "Use a different contact link for each channel and record whether the requested date was available. Compare confirmed bookings against enquiries for available dates. Otherwise, a busy weekend can make a useful campaign look ineffective.",
  },
  {
    path: "/digital-marketing-lucknow",
    name: "Lucknow",
    description: "Plan digital marketing across Lucknow neighbourhoods with local SEO, area-specific ads and booking reports for the places your team can actually serve.",
    intro: "A citywide campaign can bring requests from places your team cannot reach on time. We help Lucknow businesses plan local search and paid ads around actual travel limits, available staff and the services customers need.",
    example: "Planning home services by area",
    services: [
      ["seo", "Start with a Lucknow service page that explains what a visit includes. Give a neighbourhood its own section when coverage, scheduling or a travel fee differs there."],
      ["meta-ads", "Test the same cleaning offer in two areas you cover, such as Gomti Nagar and Ashiyana. Keep the offer and booking form consistent so you can compare the areas fairly."],
      ["lead-generation", "Collect the locality, job size and preferred time. Track completed jobs alongside travel time and cancellations to see which enquiries your team can serve reliably."],
    ],
    question: "When is a neighbourhood campaign worth separating?",
    answer: "Separate an area when you can act on the difference. For example, a team with open morning slots in one part of Lucknow could advertise those slots there. If availability and terms are identical, a single city campaign can be easier to manage.",
  },
  {
    path: "/digital-marketing-gomti-nagar-lucknow",
    name: "Gomti Nagar, Lucknow",
    description: "Explore digital marketing in Gomti Nagar, Lucknow. Link local SEO, appointment pages and WhatsApp reminders so visitors can find and confirm a time.",
    intro: "For a business that takes appointments in Gomti Nagar, a customer needs to know where to arrive, how long to allow and whether the time is confirmed. We help put those answers into the booking process.",
    example: "From map searches to appointments",
    services: [
      ["seo", "If customers visit your premises, check the map pin against the actual entrance. Include the correct building, floor and access directions for visitors coming from elsewhere in Lucknow."],
      ["website-development", "Show the service duration and whether an appointment is online or in person. Make it clear when a visitor is requesting a time and when they have a confirmed slot."],
      ["whatsapp-marketing", "With permission, send a confirmation that includes the date, time, directions and a rescheduling option. Keep appointment messages separate from promotional updates."],
    ],
    question: "How do I know if visitors are having trouble finding the address?",
    answer: "Log calls asking for directions and note the point where visitors get stuck. If the same question comes up repeatedly, update the entrance instructions on your Gomti Nagar booking page and in the confirmation message.",
  },
  {
    path: "/digital-marketing-ashiyana-lucknow",
    name: "Ashiyana, Lucknow",
    description: "Explore digital marketing in Ashiyana, Lucknow for local food orders. Combine local SEO, a mobile menu and WhatsApp for pickup and delivery enquiries.",
    intro: "If you take food orders in Ashiyana, customers need to check today’s menu, the order cutoff and whether you deliver to their address. We help make these details easy to find before they start a chat.",
    example: "Taking orders for local delivery",
    services: [
      ["seo", "Link your business listing to the current menu. Explain pickup hours and the parts of Ashiyana you deliver to, rather than suggesting that every Lucknow address is eligible."],
      ["website-development", "Publish a mobile menu with readable item names, prices and portion options. Place delivery charges and the last order time beside the order button so they are easy to check."],
      ["whatsapp-marketing", "Carry the selected item and quantity into the message. Confirm the delivery locality or pickup time before accepting the order, and ask separately before sending future menu updates."],
    ],
    question: "Should pickup and delivery orders be tracked separately?",
    answer: "Yes, if the costs or cutoff times differ. Record which option the buyer chose and whether the order was fulfilled. For delivery, note requests you could not accept because the destination was outside your area.",
  },
];
