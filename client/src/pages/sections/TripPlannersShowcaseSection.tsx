import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const plannerImageCards = [
  {
    imageClass:
      "bg-[linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%),url('/figmaAssets/image-container.png')] bg-cover bg-center",
    hasDetails: false,
  },
  {
    imageClass:
      "bg-[linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%),url('/figmaAssets/col-block-4.png')] bg-cover bg-center",
    hasDetails: true,
    category: "GUIDED TOUR",
    price: "€99/Day",
    title: "Paris City Tour",
    ratingSrc: "/figmaAssets/rating.svg",
    ratingAlt: "Rating",
    duration: "7 Days tour",
  },
  {
    imageClass:
      "bg-[linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%),url('/figmaAssets/image-container-1.png')] bg-cover bg-center",
    hasDetails: false,
  },
  {
    imageClass:
      "bg-[linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%),url('/figmaAssets/image-container-2.png')] bg-cover bg-center",
    hasDetails: false,
  },
];

export const TripPlannersShowcaseSection = (): JSX.Element => {
  return (
    <section className="w-full py-[60px] sm:py-[80px] lg:py-[140px]">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-12 px-6 sm:px-10 lg:flex-row lg:items-center lg:gap-[100px] lg:pl-[182px] lg:pr-0">
        <header className="flex w-full max-w-[420px] flex-col justify-center gap-8">
          <div className="flex flex-col items-start gap-5">
            <h2 className="[font-family:'Playfair_Display',Helvetica] text-[40px] font-normal leading-none tracking-[0] text-[#172432] sm:text-[52px] lg:text-[64px]">
              Trip Planners
            </h2>
            <img
              className="h-[3px] w-[231px]"
              alt="Line"
              src="/figmaAssets/line-1-1.svg"
            />
          </div>
          <p className="[font-family:'Rubik',Helvetica] text-lg font-normal leading-[normal] tracking-[0] text-[#767e86]">
            20 years from now you will be more disappointed by the things that
            you didn&apos;t do. Stop regretting and start travelling, start
            throwing off the bowlines.
          </p>
          <div className="flex items-center gap-[14px]">
            <div className="h-[43px] w-[43px] bg-[#172432]" />
            <Button
              type="button"
              className="h-auto rounded-xl bg-[#ff7757] px-5 py-5 [font-family:'Rubik',Helvetica] text-lg font-normal tracking-[0] text-white hover:bg-[#ff7757]/90"
            >
              View all trip plans
            </Button>
            <div className="h-[43px] w-[43px] bg-[#767e86]" />
          </div>
        </header>
        <div className="grid w-full grid-cols-2 gap-4 sm:gap-6 lg:flex lg:flex-1 lg:items-start lg:gap-8">
          {plannerImageCards.map((card, index) =>
            card.hasDetails ? (
              <article key={`planner-card-${index}`} className="flex flex-col">
                <Card className="w-full min-w-0 rounded-[26px] border-0 bg-transparent p-0 shadow-none lg:w-[300px]">
                  <CardContent className="p-0">
                    <div
                      className={`h-[240px] w-full rounded-[26px] sm:h-[300px] lg:h-[399px] ${card.imageClass}`}
                    />
                  </CardContent>
                </Card>
                <div className="flex w-full flex-col items-start gap-3 px-0 py-5 lg:w-[300px]">
                  <div className="flex w-full items-start justify-between gap-4">
                    <span className="[font-family:'Rubik',Helvetica] text-base font-normal leading-[normal] tracking-[0] text-[#172432] sm:text-lg">
                      {card.category}
                    </span>
                    <span className="[font-family:'Rubik',Helvetica] text-base font-normal leading-[normal] tracking-[0] text-[#172432] sm:text-lg">
                      {card.price}
                    </span>
                  </div>
                  <h3 className="[font-family:'Playfair_Display',Helvetica] text-2xl font-semibold leading-[normal] tracking-[0] text-[#172432] sm:text-[28px]">
                    {card.title}
                  </h3>
                  <div className="flex w-full items-start justify-between gap-4">
                    <img
                      className="shrink-0"
                      alt={card.ratingAlt}
                      src={card.ratingSrc}
                    />
                    <span className="[font-family:'Rubik',Helvetica] text-base font-normal leading-[normal] tracking-[0] text-[#172432] sm:text-lg">
                      {card.duration}
                    </span>
                  </div>
                </div>
              </article>
            ) : (
              <Card
                key={`planner-card-${index}`}
                className="w-full min-w-0 rounded-[26px] border-0 bg-transparent p-0 shadow-none lg:w-[300px]"
              >
                <CardContent className="p-0">
                  <div
                    className={`h-[240px] w-full rounded-[26px] sm:h-[300px] lg:h-[399px] ${card.imageClass}`}
                  />
                </CardContent>
              </Card>
            ),
          )}
        </div>
      </div>
    </section>
  );
};
