export type NavigationItem = Readonly<{
  label: string;
  href: `/${string}` | "/";
}>;

export type SiteContent = Readonly<{
  locale: "it";
  brand: {
    name: string;
    descriptor: string;
    payoff: string;
  };
  territory: string;
  navigation: readonly NavigationItem[];
  utilityNavigation: readonly NavigationItem[];
  primaryCta: NavigationItem;
  contact: {
    email: string;
    phoneLabel: string;
    phoneHref: `tel:${string}`;
    linkedinLabel: string;
    linkedinHref: `https://${string}`;
  };
  creator: {
    label: string;
    href: `https://${string}`;
  };
}>;
