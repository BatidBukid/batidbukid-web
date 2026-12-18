import type { Metadata } from "next";
import SulongTechClient from "./SulongTechClient";

export const metadata: Metadata = {
  title: "About SULONG-TECH | BatidBukid",
  description:
    "Meet SULONG-TECH — a team of young innovators bringing ideas to life through technology, collaboration, and meaningful agricultural solutions.",
};

export default function SulongTechPage() {
  return <SulongTechClient />;
}
