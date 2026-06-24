import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const bookingFields = [
  {
    label: "DESTINATION",
    value: "Dubai",
    hasIcon: false,
    valueClassName:
      "[font-family:'Playfair_Display',Helvetica] font-normal text-[#172432] text-xl tracking-[0] leading-[normal]",
  },
  {
    label: "PERSON",
    value: "2",
    hasIcon: true,
    valueClassName:
      "[font-family:'Playfair_Display',Helvetica] font-normal text-[#172432] text-xl tracking-[0] leading-[normal]",
  },
  {
    label: "CHECK IN",
    value: "Sun, 17th Sep 2020",
    hasIcon: true,
    valueClassName:
      "[font-family:'Playfair_Display',Helvetica] font-normal text-[#172432] text-xl tracking-[0] leading-[normal]",
  },
  {
    label: "CHECK OUT",
    value: "Tue, 17th Oct 2020",
    hasIcon: true,
    valueClassName:
      "[font-family:'Playfair_Display',Helvetica] font-normal text-[#172432] text-lg tracking-[0] leading-[normal]",
  },
];

export const HeroIntroSection = (): JSX.Element => {
  return (
    <section
      className="relative flex min-h-[720px] w-full items-center bg-[linear-gradient(0deg,rgba(0,0,0,0.3)_0%,rgba(0,0,0,0.3)_100%),url('/figmaAssets/hero-section.png')] bg-cover bg-center bg-no-repeat py-[100px]"
      aria-label="Hero introduction"
    >
      <div className="mx-auto flex w-full max-w-[1920px] flex-col items-start justify-center gap-[120px] pl-4 pr-6 sm:pl-8 md:pl-12 lg:pl-20 xl:pl-[182px]">
        <header className="flex w-full max-w-[900px] flex-col items-start justify-center gap-4">
          <h1 className="self-stretch [font-family:'Playfair_Display',Helvetica] text-[42px] font-normal leading-[1.05] tracking-[0] text-white sm:text-[56px] lg:text-[72px] xl:text-[84px]">
            Start your unforgettable <br />
            journey with us.
          </h1>
          <p className="self-stretch [font-family:'Rubik',Helvetica] text-lg font-normal tracking-[0] text-white sm:text-xl xl:text-2xl">
            The best travel for your jouney begins now
          </p>
        </header>
        <div className="flex w-full items-center justify-between gap-6">
          <Card className="w-full max-w-[1473px] rounded-[0px_20px_20px_0px] border-0 bg-white shadow-none">
            <CardContent className="p-0">
              <div className="flex flex-col xl:flex-row xl:items-stretch">
                <div className="grid flex-1 grid-cols-1 gap-8 px-4 py-6 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:pl-10 xl:pl-[40px] xl:pr-0">
                  {bookingFields.map((field) => (
                    <div
                      key={field.label}
                      className="flex min-w-0 flex-col items-start justify-center gap-3"
                    >
                      <p className="[font-family:'Rubik',Helvetica] text-base font-normal tracking-[0] text-[#767e86] whitespace-nowrap">
                        {field.label}
                      </p>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between border-b border-black pb-2.5 text-left"
                        aria-label={field.label}
                      >
                        <span
                          className={`${field.valueClassName} min-w-0 truncate`}
                        >
                          {field.value}
                        </span>
                        {field.hasIcon ? (
                          <img
                            className="ml-3 h-6 w-6 shrink-0"
                            alt="Chevron down"
                            src="/figmaAssets/chevron-down.svg"
                          />
                        ) : null}
                      </button>
                    </div>
                  ))}
                </div>
                <Button
                  type="button"
                  className="h-auto min-h-[120px] w-full rounded-[0px_0px_20px_20px] bg-[#ff7757] px-5 py-8 hover:bg-[#ff7757]/90 xl:w-[170px] xl:rounded-[0px_20px_20px_0px] xl:px-5 xl:py-[60px]"
                >
                  <span className="flex w-full items-center gap-3 text-left">
                    <span className="flex-1 [font-family:'Playfair_Display',Helvetica] text-3xl font-normal tracking-[0] text-white sm:text-4xl">
                      Book Now
                    </span>
                    <img
                      className="h-[14.73px] w-[22px] shrink-0"
                      alt="Arrow"
                      src="/figmaAssets/arrow-1.svg"
                    />
                  </span>
                </Button>
              </div>
            </CardContent>
          </Card>
          <img
            className="hidden h-[229px] w-4 shrink-0 xl:block"
            alt="Slider"
            src="/figmaAssets/slider.svg"
          />
        </div>
      </div>
    </section>
  );
};
