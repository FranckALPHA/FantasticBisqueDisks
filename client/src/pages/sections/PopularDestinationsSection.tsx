import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const destinations = [
  {
    title: "Monument of Berlin",
    location: "Berlin, Germany",
    image: "/figmaAssets/col-block.png",
  },
  {
    title: "Millennium Bridge",
    location: "London, United Kingdom",
    image: "/figmaAssets/col-block-1.png",
  },
  {
    title: "Rialto Bridge",
    location: "Venice, Italy",
    image: "/figmaAssets/col-block-2.png",
  },
  {
    title: "Sea of Orange Tiles",
    location: "Lisbon, Portugal",
    image: "/figmaAssets/col-block-3.png",
  },
];

export const PopularDestinationsSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-white py-12 md:py-16 lg:py-[72px]">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-10 px-8 sm:px-10 md:px-12 lg:gap-12 lg:px-16 xl:px-[120px] 2xl:px-[182px]">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-[740px] flex-1 flex-col gap-6">
            <div className="flex flex-col gap-4">
              <h2 className="[font-family:'Playfair_Display',Helvetica] text-[32px] font-normal leading-none tracking-[0] text-[#172432] sm:text-[40px] lg:text-[64px]">
                Popular Destinations
              </h2>
              <img
                className="h-[3px] w-[180px] sm:w-[240px] lg:w-[365px]"
                alt="Line"
                src="/figmaAssets/line-1-2.svg"
              />
            </div>
            <p className="[font-family:'Rubik',Helvetica] text-sm font-normal leading-normal tracking-[0] text-[#767e86] sm:text-base lg:text-2xl">
              Most popular destinations around the world, from historical places
              to natural wonders.
            </p>
          </div>
          <nav
            aria-label="Popular destinations navigation"
            className="flex items-center gap-3 self-end lg:gap-4"
          >
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-auto w-auto rounded-md p-0 hover:bg-transparent"
              aria-label="Previous destinations"
            >
              <img
                className="block h-auto w-auto"
                alt="Previous destinations"
                src="/figmaAssets/chevron-down-2.svg"
              />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-auto w-auto rounded-md p-0 hover:bg-transparent"
              aria-label="Next destinations"
            >
              <img
                className="block h-auto w-auto"
                alt="Next destinations"
                src="/figmaAssets/chevron-down-3.svg"
              />
            </Button>
          </nav>
        </header>
        <div className="overflow-x-auto">
          <div className="flex min-w-max items-start gap-4 sm:gap-6 lg:gap-8">
            {destinations.map((destination) => (
              <Card
                key={destination.title}
                className="w-[220px] shrink-0 overflow-hidden rounded-[20px] border-0 bg-transparent shadow-none sm:w-[260px] md:w-[320px] lg:w-[360px] xl:w-[420px] 2xl:w-[497px]"
              >
                <CardContent className="p-0">
                  <article
                    className="flex min-h-[300px] flex-col justify-end rounded-[20px] bg-cover bg-center bg-no-repeat px-4 py-6 sm:min-h-[360px] sm:px-5 sm:py-7 md:min-h-[430px] lg:min-h-[520px] lg:px-6 lg:py-8 xl:min-h-[600px] 2xl:h-[661px] 2xl:min-h-[661px] rounded-[26px]"
                    style={{
                      backgroundImage: `linear-gradient(0deg, rgba(255,119,87,0.1) 0%, rgba(255,119,87,0.1) 100%), url(${destination.image})`,
                    }}
                  >
                    <div className="flex w-full flex-col items-start gap-[14px] lg:gap-[17px]">
                      <h3 className="[font-family:'Playfair_Display',Helvetica] text-xl font-medium leading-none tracking-[0] text-white sm:text-2xl lg:text-[28px]">
                        {destination.title}
                      </h3>
                      <div className="flex w-full items-center gap-3 lg:gap-4">
                        <img
                          className="h-5 w-5 lg:h-6 lg:w-6"
                          alt="Location"
                          src="/figmaAssets/location-1.svg"
                        />
                        <p className="[font-family:'Rubik',Helvetica] flex-1 text-sm font-normal leading-normal tracking-[0] text-white sm:text-base lg:text-2xl">
                          {destination.location}
                        </p>
                      </div>
                    </div>
                  </article>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
