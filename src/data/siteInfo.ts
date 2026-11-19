// Single source of truth for Dreaamzarrow Homes brand, contact details, social links and legal info
// Strictly ASCII only - escape non-ASCII characters

export const BRAND_NAME = "Dreaamzarrow Homes";
export const SHORT_BRAND_NAME = "Dreaamzarrow";
export const FOUNDED_YEAR = 2020;

export const ADDRESS_LINES = [
  "Road No. 36, Jubilee Hills",
  "Near Metro Station, Hyderabad",
  "Telangana 500033"
];

export const MAPS_LINK = "https://maps.google.com/?q=Road+No+36+Jubilee+Hills+Hyderabad";

export const PHONES = ["+91 98490 12345", "+91 98490 67890"];
export const CONTACT_PHONE = PHONES[0];

export const EMAILS = ["concierge@dreaamzarrow.com", "sales@dreaamzarrow.com"];
export const CONTACT_EMAIL = EMAILS[0];

export const WHATSAPP_NUMBER = "919849012345";
export const WHATSAPP_DISPLAY = "+91 98490 12345";

export const OFFICE_HOURS = "Mon \u2013 Sat: 9:00 AM \u2013 7:00 PM";

export const TAGLINE = "Premium homes across Hyderabad";

export const DESCRIPTION = "A trusted real estate partner curating Hyderabad\u2019s most distinguished estates, villas, and prime residential developments.";

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "Facebook", href: "https://facebook.com/dreaamzarrowhomes", icon: "Facebook" },
  { name: "Instagram", href: "https://instagram.com/dreaamzarrowhomes", icon: "Instagram" },
  { name: "YouTube", href: "https://youtube.com/@dreaamzarrowhomes", icon: "Youtube" }
];

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Properties", href: "/buy" },
  { label: "FAQ\u2019s", href: "/faqs" },
  { label: "Contact", href: "mailto:concierge@dreaamzarrow.com" }
];

export const SERVICE_LINKS: NavLinkItem[] = [
  { label: "Apartments", href: "/buy?type=Apartment" },
  { label: "Villas", href: "/buy?type=Villa" },
  { label: "Commercial", href: "/buy?type=Commercial" },
  { label: "Projects", href: "/buy" },
  { label: "Requirements", href: "/rent/share-requirement" }
];

export const LEGAL_LINKS: NavLinkItem[] = [
  { label: "Terms and Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" }
];
