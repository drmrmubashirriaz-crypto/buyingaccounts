import type { Metadata } from "next";
import ListingGuidePage from "@/components/ListingGuidePage";
import { instagramListing } from "@/content/listings/instagram";

export const metadata: Metadata = {
  title: instagramListing.title,
  description: instagramListing.metaDescription,
  alternates: {
    canonical: `/${instagramListing.slug}`,
  },
  openGraph: {
    title: instagramListing.title,
    description: instagramListing.metaDescription,
    type: "article",
  },
};

export default function BestSitesToBuyInstagramAccountsPage() {
  return <ListingGuidePage guide={instagramListing} />;
}
