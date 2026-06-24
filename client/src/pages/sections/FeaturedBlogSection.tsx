import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const sectionContent = {
  title: "Our Blog",
  subtitle: "An insight the incredible experience in the world",
  heading: ["Beautiful Italy", "Let&apos;s travel"],
  description:
    "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound the actual teachings of the great explorer of the truth, the master- builder of human happiness. No one rejects, dislike, or avoids plasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremly painful. Nor again is there anyone who loves or pursues.",
  lineSrc: "/figmaAssets/line-1-3.svg",
  imageSrc: "/figmaAssets/image-container-3.png",
  arrowSrc: "/figmaAssets/arrow-1.svg",
};

export const FeaturedBlogSection = (): JSX.Element => {
  return (
    <section className="w-full px-6 py-16 sm:px-8 md:px-12 lg:px-20 xl:px-[182px] xl:py-[140px]">
      <div className="mx-auto flex w-full max-w-[1556px] flex-col items-start gap-12 xl:gap-[100px]">
        <header className="flex w-full items-center">
          <div className="inline-flex flex-col items-start gap-6 xl:gap-8">
            <div className="inline-flex flex-col items-start gap-4 xl:gap-5">
              <h2 className="mt-[-1.00px] text-[#172432] [font-family:'Playfair_Display',Helvetica] text-[34px] font-normal leading-none tracking-[0] sm:text-[44px] lg:text-[54px] xl:text-[64px]">
                {sectionContent.title}
              </h2>
              <img
                className="h-[3px] w-[150px]"
                alt="Line"
                src={sectionContent.lineSrc}
              />
            </div>
            <p className="[font-family:'Rubik',Helvetica] text-lg font-normal tracking-[0] text-[#767e86] sm:text-xl lg:text-2xl">
              {sectionContent.subtitle}
            </p>
          </div>
        </header>
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(320px,762px)_minmax(0,1fr)]">
          <Card className="overflow-hidden rounded-[26px] border-0 bg-transparent shadow-none">
            <CardContent className="p-0">
              <div className="h-[320px] w-full rounded-[26px] sm:h-[420px] md:h-[520px] lg:h-[720px] xl:h-[873px]">
                <img
                  className="h-full w-full object-cover"
                  alt="Beautiful Italy"
                  src={sectionContent.imageSrc}
                />
              </div>
            </CardContent>
          </Card>
          <article className="flex flex-col items-start gap-5 xl:gap-6">
            <h3 className="w-full text-[#172432] [font-family:'Playfair_Display',Helvetica] text-[34px] font-normal leading-[1.1] tracking-[0] sm:text-[40px] lg:text-[46px] xl:mt-[-1.00px] xl:text-[54px] xl:leading-[normal]">
              {sectionContent.heading.map((line) => (
                <span key={line}>
                  {line === "Let&apos;s travel" ? (
                    <>
                      Let&apos;s travel
                      <br />
                    </>
                  ) : (
                    <>
                      {line}
                      <br className="hidden xl:block" />
                    </>
                  )}
                </span>
              ))}
            </h3>
            <p className="w-full [font-family:'Rubik',Helvetica] text-base font-normal leading-8 tracking-[0] text-[#172432] sm:text-lg sm:leading-9 xl:text-2xl xl:leading-[52px]">
              {sectionContent.description}
            </p>
            <Button
              variant="ghost"
              className="h-auto p-0 text-left hover:bg-transparent"
            >
              <span className="flex items-center gap-5">
                <span className="[font-family:'Rubik',Helvetica] text-lg font-normal leading-8 tracking-[0] text-[#ff7757] sm:text-xl xl:mt-[-1.00px] xl:text-2xl xl:leading-[52px]">
                  Read More
                </span>
                <img
                  className="h-[14.73px] w-7"
                  alt="Arrow"
                  src={sectionContent.arrowSrc}
                />
              </span>
            </Button>
          </article>
        </div>
      </div>
    </section>
  );
};
