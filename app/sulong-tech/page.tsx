import type { Metadata } from "next";
import SulongTechClient from "./SulongTechClient";

export const metadata: Metadata = {
  title: "About SULONG-TECH",
  description:
    "Meet SULONG-TECH — a team of young innovators bringing ideas to life through technology, collaboration, and meaningful agricultural solutions.",
  alternates: {
    canonical: "/sulong-tech",
  },
  openGraph: {
    title: "About SULONG-TECH | BatidBukid",
    description:
      "Meet SULONG-TECH — a team of young innovators bringing ideas to life through technology, collaboration, and meaningful agricultural solutions.",
    url: "/sulong-tech",
  },
};

export default function SulongTechPage() {
  return <SulongTechClient />;
}
