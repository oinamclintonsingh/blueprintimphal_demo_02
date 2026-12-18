export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_SERVICE_LINKS: NavItem[] = [
  {
    label: "Architecture & Construction",
    href: "/services#architecture-construction",
  },
  { label: "Interior Design", href: "/services#interior-design" },
  { label: "Modular Kitchens", href: "/services#modular-kitchens" },
  { label: "Custom Furniture", href: "/services#custom-furniture" },
];
