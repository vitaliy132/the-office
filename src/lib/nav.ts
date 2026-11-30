export const navLinks = [
  { href: "/home", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/events", label: "Upcoming Events" },
  { href: "/previous-events", label: "Previous Events" },
  { href: "/artists", label: "Our Artists" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
] as const;

export const bareRoutes = [
  "/",
  "/home",
  "/about",
  "/events",
  "/previous-events",
  "/artists",
  "/portfolio",
  "/contact",
] as const;

export function isBareRoute(pathname: string) {
  return bareRoutes.some((route) => route === pathname);
}
