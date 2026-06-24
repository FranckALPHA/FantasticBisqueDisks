import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const offers = [
  {
    city: "Lisbon, Portugal",
    price: "€500",
    image: "/figmaAssets/image-container-4.png",
    usesStars: true,
  },
  {
    city: "Athens, Greece",
    price: "€800",
    image: "/figmaAssets/image-container-5.png",
    usesStars: false,
  },
  {
    city: "Rome, Italy",
    price: "€750",
    image: "/figmaAssets/image-container-6.png",
    usesStars: false,
  },
];

export const SpecialOfferShowcaseSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-4 py-16 sm:px-6 lg:px-[182px] lg:py-[140px]">
      <div className="mx-auto flex w-full max-w-[1556px] flex-col gap-12 lg:gap-[100px]">
        <header className="flex w-full flex-col-reverse gap-8 sm:flex-row sm:items-end sm:justify-between">
          <Button
            type="button"
            variant="ghost"
            className="h-auto w-fit p-0 hover:bg-transparent"
            aria-label="Previous offers"
          >
            <img
              className="block h-auto w-auto"
              alt="Arrow"
              src="/figmaAssets/arrow.svg"
            />
          </Button>
          <div className="inline-flex flex-col items-start gap-6 self-end text-left sm:items-end sm:text-right">
            <div className="inline-flex flex-col items-start gap-4 sm:items-end sm:gap-5">
              <h2 className="mt-[-1.00px] w-fit [font-family:'Playfair_Display',Helvetica] text-4xl font-normal leading-[normal] tracking-[0] text-[#172432] sm:text-5xl lg:text-[64px]">
                Special Offer
              </h2>
              <img
                className="relative h-[3px] w-[180px] sm:w-[241px]"
                alt="Line"
                src="/figmaAssets/line-1-5.svg"
              />
            </div>
            <p className="w-fit [font-family:'Rubik',Helvetica] text-lg font-normal leading-[normal] tracking-[0] text-[#767e86] sm:text-xl lg:text-2xl">
              Check out our special offer and discounts
            </p>
          </div>
        </header>
        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-3">
          {offers.map((offer) => (
            <Card
              key={offer.city}
              className="overflow-hidden rounded-[26px] border-0 bg-transparent p-0 shadow-none"
            >
              <CardContent className="p-0">
                <div
                  className="h-[240px] w-full rounded-t-[26px] bg-cover bg-center bg-no-repeat sm:h-[286px]"
                  style={{
                    backgroundImage: `linear-gradient(0deg, rgba(255,119,87,0.1) 0%, rgba(255,119,87,0.1) 100%), url(${offer.image})`,
                  }}
                />
                <div className="flex flex-col gap-6 rounded-b-[26px] bg-[#fff8f1] px-6 py-8 sm:py-10">
                  <div className="inline-flex flex-col items-start gap-2">
                    <h3 className="mt-[-1.00px] w-full [font-family:'Muli-Regular',Helvetica] text-2xl font-normal leading-[normal] tracking-[0] text-[#767e86] sm:text-[28px]">
                      {offer.city}
                    </h3>
                    {offer.usesStars ? (
                      <div className="inline-flex items-start gap-1">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <img
                            key={`${offer.city}-star-${index}`}
                            className="h-6 w-6"
                            alt="Star"
                            src="/figmaAssets/star.svg"
                          />
                        ))}
                      </div>
                    ) : (
                      <img
                        className="block h-auto w-auto"
                        alt="Rating"
                        src="/figmaAssets/rating.svg"
                      />
                    )}
                  </div>
                  <p className="[font-family:'Rubik',Helvetica] text-lg font-normal leading-[normal] tracking-[0] text-[#172432]">
                    5 nights and 4 days in 5 star hotel, breakfast and lunch
                    included. Very popular during the renaissance. Passage and
                    going through the cites of the world in classical
                    literature.
                  </p>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="inline-flex items-center gap-2">
                      <span className="[font-family:'Rubik',Helvetica] text-xl font-normal leading-[normal] tracking-[0] text-[#767e86] whitespace-nowrap">
                        From
                      </span>
                      <span className="mt-[-1.00px] [font-family:'Rubik',Helvetica] text-[32px] font-normal leading-[normal] tracking-[0] text-[#ff7757] whitespace-nowrap sm:text-[40px]">
                        {offer.price}
                      </span>
                    </div>
                    <Button
                      type="button"
                      className="h-auto self-start rounded-xl bg-[#ff7653] px-8 py-4 [font-family:'Rubik',Helvetica] text-base font-normal tracking-[0] text-white hover:bg-[#ff7653]/90 sm:self-stretch sm:px-10 sm:py-5 sm:text-xl"
                    >
                      DETAILS
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
