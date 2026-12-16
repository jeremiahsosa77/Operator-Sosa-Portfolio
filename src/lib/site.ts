import type { Metadata } from "next";
import { profile } from "@/data/profile";
export const origin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://localhost:3000");
export function metadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const socialTitle = path === "/" ? title : title + " | " + profile.name;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      title: socialTitle,
      description,
      url: path,
      siteName: "Sosa // Operator Interface",
      images: [
        {
          url: "/images/social.jpg",
          width: 1200,
          height: 630,
          alt: "Jeremiah Sosa — Software Engineering",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/images/social.jpg"],
    },
  };
}
export const person = {
  "@type": "Person",
  name: profile.name,
  url: origin,
  jobTitle: profile.role,
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: profile.interests,
};
export function schema(item: object) {
  return JSON.stringify({ "@context": "https://schema.org", ...item }).replace(
    /</g,
    "\\u003c",
  );
}
