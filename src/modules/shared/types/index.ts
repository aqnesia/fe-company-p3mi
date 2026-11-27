export interface NavItem {
  label: string;
  href: string;
  children?: {
    label: string;
    description?: string;
    href: string;
    icon?: string;
  }[];
}
