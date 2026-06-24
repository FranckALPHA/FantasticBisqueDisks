import { Card, CardContent } from "@/components/ui/card";
import { FeaturedBlogSection } from "./sections/FeaturedBlogSection";
import { PopularDestinationsSection } from "./sections/PopularDestinationsSection";
import { SiteFooterSection } from "./sections/SiteFooterSection";
import { DestinationGallerySection } from "./sections/DestinationGallerySection";
import { SiteHeaderSection } from "./sections/SiteHeaderSection";
import { HeroIntroSection } from "./sections/HeroIntroSection";
import { NewsletterSignupSection } from "./sections/NewsletterSignupSection";
import { SpecialOfferShowcaseSection } from "./sections/SpecialOfferShowcaseSection";
import { TravelerTestimonialsSection } from "./sections/TravelerTestimonialsSection";
import { TripPlannersShowcaseSection } from "./sections/TripPlannersShowcaseSection";

const sectionOrder = [
  { id: "site-header", component: <SiteHeaderSection /> },
  { id: "hero-intro", component: <HeroIntroSection /> },
  { id: "popular-destinations", component: <PopularDestinationsSection /> },
  { id: "special-offer-showcase", component: <SpecialOfferShowcaseSection /> },
  { id: "featured-blog", component: <FeaturedBlogSection /> },
  { id: "trip-planners-showcase", component: <TripPlannersShowcaseSection /> },
  { id: "destination-gallery", component: <DestinationGallerySection /> },
  { id: "traveler-testimonials", component: <TravelerTestimonialsSection /> },
  { id: "newsletter-signup", component: <NewsletterSignupSection /> },
  { id: "site-footer", component: <SiteFooterSection /> },
];

export const Desktop = (): JSX.Element => {
  return (
    <main className="w-full bg-white text-foreground">
<Card className="h-auto w-full rounded-none border-0 bg-transparent shadow-none">
<CardContent className="flex flex-col gap-0 p-0">
{sectionOrder.map((section) => {
            const isNewsletterSection = section.id === "newsletter-signup";

            return (
              <section
                key={section.id}
                id={section.id}
                className={
                  isNewsletterSection
                    ? "relative mx-auto w-full max-w-[66%]"
                    : "relative w-full"
                }
                aria-label={section.id}
              >
                {section.component}
              </section>
);
          })}
        </CardContent>
</Card>
</main>
);
};