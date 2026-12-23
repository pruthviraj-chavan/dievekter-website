export const PRIMARY_NAV = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  {
    name: "Services",
    href: "/services",
    prefixes: ["/services", "/solutions", "/agents"],
  },
  {
    name: "Projects",
    href: "/projects",
    prefixes: ["/projects", "/portfolio", "/products"],
  },
  { name: "Free Tools", href: "/tools", prefixes: ["/tools", "/development-kit"] },
  { name: "Blog", href: "/blog", prefixes: ["/blog"] },
  { name: "Contact", href: "/contact" },
] as const;

export const MOBILE_EXTRA_LINKS = [
  { name: "AI Agents", href: "/services/ai-agents" },
  { name: "Website Dev", href: "/services/website-development" },
  { name: "Solutions", href: "/solutions" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Products", href: "/products" },
  { name: "Internships", href: "/internship" },
] as const;

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/dievekter" },
  { label: "GitHub", href: "https://github.com/dievekter" },
  { label: "Instagram", href: "https://www.instagram.com/dievekter_tech/" },
  {
    label: "WhatsApp",
    href: "https://wa.me/919404895667?text=Hi%20Dievekter%20Tech!%20I%20would%20like%20to%20discuss%20a%20project.",
  },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { name: "Website Terms of Use", href: "/terms-of-use" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms of Service", href: "/terms" },
  { name: "Support Policy", href: "/support-policy" },
  { name: "Acceptable Use Policy", href: "/acceptable-use" },
] as const;

export const FOOTER_COLUMNS = [
  {
    heading: "Technology Solutions",
    links: [
      { name: "All Technology Services", href: "/services" },
      { name: "Website Development", href: "/services/website-development" },
      { name: "Mobile App Development", href: "/services/mobile-app-development" },
      { name: "Custom Software", href: "/services/custom-software-development" },
      { name: "AI Agents & Voicebots", href: "/services/ai-agents" },
      { name: "Business & CRM Automation", href: "/services/business-automation" },
      { name: "API & Cloud Solutions", href: "/services/api-integration" },
    ],
  },
  {
    heading: "Company & Journal",
    links: [
      { name: "About dieVekter", href: "/about" },
      { name: "Shipped Projects", href: "/projects" },
      { name: "Systems Portfolio", href: "/portfolio" },
      { name: "Software Products", href: "/products" },
      { name: "Editorial Journal", href: "/blog" },
      { name: "Office Locations", href: "/locations" },
      { name: "Careers & Jobs", href: "/jobs" },
      { name: "Internships", href: "/internship" },
    ],
  },
  {
    heading: "Free Tools",
    links: [
      { name: "All Free Tools", href: "/tools" },
      { name: "GST Calculator", href: "/tools/gst-calculator" },
      { name: "GST Invoice Generator", href: "/tools/gst-invoice-generator" },
      { name: "Salary Slip Generator", href: "/tools/salary-slip-generator" },
      { name: "UPI QR Code Generator", href: "/tools/upi-qr-code-generator" },
      { name: "Guntha and Land Area", href: "/tools/land-area-converter" },
      { name: "7/12 Area Calculator", href: "/tools/7-12-area-calculator" },
      { name: "JSON Formatter", href: "/tools/json-formatter" },
      { name: "Developer Kit", href: "/development-kit" },
    ],
  },
  {
    heading: "Legal & Compliance",
    links: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Website Terms of Use", href: "/terms-of-use" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Support Policy", href: "/support-policy" },
      { name: "Acceptable Use Policy", href: "/acceptable-use" },
    ],
  },
] as const;
