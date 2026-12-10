import React from "react";
import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { dictionaries } from "@/lib/dictionary";

export const metadata: Metadata = {
  title: dictionaries.en.meta.title,
  description: dictionaries.en.meta.description,
  openGraph: {
    title: dictionaries.en.meta.title,
    description: dictionaries.en.meta.description,
    images: ["/images/share-img.jpg"],
    type: "website",
  },
};

export default function EnglishHomePage() {
  return <HomePage locale="en" />;
}
