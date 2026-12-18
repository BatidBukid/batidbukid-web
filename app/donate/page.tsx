import type { Metadata } from "next";
import DonateClient from "./DonateClient";

export const metadata: Metadata = {
  title: "Donations Coming Soon",
  description:
    "BatidBukid's official donation portal is coming soon. Learn how future support will help Filipino farmers, cooperatives, and SULONG-TECH community initiatives.",
  alternates: {
    canonical: "/donate",
  },
  openGraph: {
    title: "Donations Coming Soon | BatidBukid",
    description:
      "BatidBukid's official donation portal is coming soon. Learn how future support will help Filipino farmers, cooperatives, and SULONG-TECH community initiatives.",
    url: "/donate",
  },
};

export default function DonatePage() {
  return <DonateClient />;
}
