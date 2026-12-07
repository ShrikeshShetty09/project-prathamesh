import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About Cybas Agro Nutraceuticals (Devamrut) — established in 2019 by Mr. Chetan Sasane in Pune with a 500 TCD SS304 stainless steel manufacturing facility in Patas, Pune.",
};

export default function AboutPage() {
  return <AboutClient />;
}
