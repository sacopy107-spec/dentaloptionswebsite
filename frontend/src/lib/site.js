export const SITE = {
  name: "Dental Options",
  doctor: "Dr. Vandana Singh",
  credentials: "BDS · Certified Oral Implantologist",
  education: "Maulana Azad Medical College · Ex-LNJP Hospital",
  experience: "25+ years",
  consultationFee: "₹500",
  tagline: "Gentle, modern dentistry in the heart of New Delhi.",
  address: "158 Satya Niketan, New Delhi",
  hoursLabel: "Mon – Sat",
  hoursMorning: "11:00 AM – 2:00 PM",
  hoursEvening: "5:30 PM – 8:30 PM",
  whatsappNumber: "919717043075",
  whatsappMessage:
    "Hello Dr. Vandana, I'd like to book an appointment at Dental Options.",
  phoneNumber: "+919717043075",
  phoneDisplay: "+91 97170 43075",
};

export const whatsappLink = (msg) => {
  const m = encodeURIComponent(msg || SITE.whatsappMessage);
  return `https://wa.me/${SITE.whatsappNumber}?text=${m}`;
};

export const callLink = () => `tel:${SITE.phoneNumber}`;
