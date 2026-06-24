import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const galleryImages = [
  {
    src: "/figmaAssets/content.svg",
    alt: "Destination gallery",
  },
];

export const DestinationGallerySection = (): JSX.Element => {
  return (
    <section className="relative w-full px-6 py-16 sm:px-10 lg:px-[182px] lg:py-[140px]">
      <div className="mx-auto flex w-full max-w-[1556px] flex-col gap-12 lg:gap-[100px]">
        <header className="flex w-full flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex min-w-0 flex-1 flex-col items-start gap-8">
            <div className="flex w-full flex-col items-start gap-5">
              <h2 className="w-full [font-family:'Playfair_Display',Helvetica] text-4xl font-normal leading-none tracking-[0] text-[#172432] sm:text-5xl lg:mt-[-1.00px] lg:text-[64px]">
                Destination Gallery
              </h2>
              <img
                className="h-[3px] w-[283px] max-w-full"
                alt="Line"
                src="/figmaAssets/line-1.svg"
              />
            </div>
            <p className="[font-family:'Rubik',Helvetica] text-base font-normal leading-normal tracking-[0] text-[#767e86] sm:text-xl lg:text-2xl">
              Our photo gallery on trip
            </p>
          </div>
          <nav
            className="flex items-center gap-2 self-start sm:self-end"
            aria-label="Gallery navigation"
          >
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-md bg-[#172432] p-0 text-white hover:bg-[#172432]/90 hover:text-white"
              aria-label="Previous gallery images"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-md bg-[#ff7757] p-0 text-white hover:bg-[#ff7757]/90 hover:text-white"
              aria-label="Next gallery images"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </Button>
          </nav>
        </header>
        <div className="w-full overflow-hidden">
          {galleryImages.map((image) => (
            <Card
              key={image.src}
              className="w-full border-0 bg-transparent shadow-none"
            >
              <CardContent className="p-0">
                <img
                  className="block h-auto w-full"
                  alt={image.alt}
                  src={image.src}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
