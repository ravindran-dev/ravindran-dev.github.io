import React from "react";
import { AboutIdentityExperience } from "@/components/about/AboutIdentityExperience";

export const metadata = {
  title: "About | Ravindran S",
  description:
    "Personal identity, engineering philosophy, Edge AI, Linux systems, and milestones of Ravindran S.",
};

export default function AboutPage() {
  return (
    <main className="w-full">
      <AboutIdentityExperience />
    </main>
  );
}
