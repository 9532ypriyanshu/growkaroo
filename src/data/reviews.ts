export type Review = {
  name: string;
  role: string;
  service: string;
  rating: number;
  date: string;
  text: string;
};

export const REVIEWS: Review[] = [
  { name: "Owner", role: "Onkar Home Solution", service: "Website Design", rating: 5, date: "2024", text: "We had no website at all. Now customers see our services, photos of completed work and can message us in one tap. The team explained every step without technical jargon." },
  { name: "Operations Manager", role: "Onkar Home Solution", service: "WhatsApp Marketing", rating: 5, date: "2024", text: "The WhatsApp catalogue and templates saved us hours. Customers get an instant reply and our team knows exactly what to say next." },
  { name: "Administration", role: "Indian Hospital", service: "Website Design", rating: 5, date: "2024", text: "The new site is organised the way patients actually search. Department pages, doctor timings and directions are easy to find, and our staff can update notices themselves." },
  { name: "Front Desk Coordinator", role: "Indian Hospital", service: "SEO", rating: 4.5, date: "2024", text: "We now get calls from people who found our department pages on Google. The monthly report is simple and tells us what changed." },
  { name: "Director", role: "95 Funding Solution", service: "Website Design", rating: 5, date: "2024", text: "Our services are complex. The team turned them into clear pages with process steps and FAQs. Prospects come to calls prepared, which saves everyone time." },
  { name: "Sales Executive", role: "95 Funding Solution", service: "Lead Generation", rating: 4.5, date: "2024", text: "All enquiries now land in one sheet with source tags. We know which campaign to spend more on and which to stop." },
  { name: "Centre Head", role: "Gurukul Computer Institute", service: "Social Media", rating: 5, date: "2024", text: "Content is consistent and looks professional. Reels and admission posts brought students who had never heard of us before." },
  { name: "Counsellor", role: "Gurukul Computer Institute", service: "Lead Generation", rating: 5, date: "2024", text: "The lead sheet with course preference and the follow-up script made our admission season far more organised." },
  { name: "Verified client", role: "Dental clinic", service: "SEO", rating: 5, date: "2024", text: "Local SEO work helped us appear in Maps searches for our area. We also appreciate that they never promised guaranteed rankings." },
  { name: "Verified client", role: "Coaching institute", service: "Social Media", rating: 4.5, date: "2024", text: "The monthly calendar approval is the best part. We know what is going out, when, and why." },
  { name: "Verified client", role: "Retail store", service: "WhatsApp Marketing", rating: 5, date: "2024", text: "Festival offers to our own customer list now bring people back to the shop. Read rates are far better than email ever was." },
  { name: "Verified client", role: "Manufacturing SME", service: "Website Design", rating: 4.5, date: "2024", text: "Our old site was slow and broken on phones. The new one loads fast and we get genuine enquiries through the form." },
];

export const AVG_RATING =
  Math.round((REVIEWS.reduce((a, r) => a + r.rating, 0) / REVIEWS.length) * 10) / 10;