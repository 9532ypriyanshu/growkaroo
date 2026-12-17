export const PHONE = "919532682449";
export const PHONE_DISPLAY = "+91 95326 82449";
export const EMAIL = "help@growkaroo.in";

export const wa = (msg: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;

export const inr = (n: number) => "₹" + Number(n).toLocaleString("en-IN");

export const inrShort = (n: number) =>
  n >= 100000 ? "₹" + (n / 100000).toFixed(1) + "L" : inr(n);

export const telHref = `tel:+${PHONE}`;
export const mailHref = `mailto:${EMAIL}`;