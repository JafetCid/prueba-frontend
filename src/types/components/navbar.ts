export interface Links {
    href: string;
    label: string;
}

export interface PropsNavbar {
    navLinks: Links[];
    href?: string;
    showLogOut?: boolean;
}