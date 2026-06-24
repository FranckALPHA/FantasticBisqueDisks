import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    avatar: "/figmaAssets/avatar.png",
    name: "John Doe",
    role: "Accountant",
    text: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound the actual teachings of the great explorer of the truth, the master- builder of human happiness.",
  },
  {
    avatar: "/figmaAssets/avatar-1.png",
    name: "John Smith",
    role: "Journalist, HWO News",
    text: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound the actual teachings of the great explorer of the truth, the master- builder of human happiness.",
  },
  {
    avatar: "/figmaAssets/avatar-2.png",
    name: "Tamara Bellis",
    role: "Managing Director, JTH",
    text: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound the actual teachings of the great explorer of the truth, the master- builder of human happiness.",
  },
];

export const TravelerTestimonialsSection = (): JSX.Element => {
  return (
    <section className="w-full px-4 pt-[140px] pb-24 sm:px-6 lg:px-[64px] xl:px-[120px] 2xl:px-[182px]">
      <div className="mx-auto flex w-full max-w-[1556px] flex-col gap-16">
        <header className="flex w-full items-start">
          <div className="flex max-w-[760px] flex-col items-start gap-8">
            <div className="flex w-full flex-col items-start gap-5">
              <h2 className="self-stretch [font-family:'Playfair_Display',Helvetica] text-4xl font-normal tracking-[0] text-[#172432] sm:text-5xl lg:text-[64px] lg:leading-[normal]">
                Traveler&apos;s Experiences
              </h2>
              <img
                className="h-[3px] w-[220px] sm:w-[280px] lg:w-[347px]"
                alt="Line"
                src="/figmaAssets/line-1-4.svg"
              />
            </div>
            <p className="self-stretch [font-family:'Rubik',Helvetica] text-lg font-normal tracking-[0] text-[#767e86] sm:text-xl lg:text-2xl lg:leading-[normal]">
              Here some awesome feedback from our travelers
            </p>
          </div>
        </header>
        <div className="flex flex-col gap-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.name}
                className="rounded-xl border-0 bg-[#f5f6f7] shadow-none"
              >
                <CardContent className="relative flex h-full flex-col items-start gap-5 px-8 pb-10 pt-[60px] sm:px-10">
                  <img
                    className="absolute left-8 top-[-50px] h-[80px] w-[80px] rounded-full object-cover sm:left-10 sm:top-[-65px] sm:h-[100px] sm:w-[100px]"
                    alt={testimonial.name}
                    src={testimonial.avatar}
                  />
                  <p className="[font-family:'Rubik',Helvetica] text-base font-normal leading-[23px] tracking-[0] text-[#767e86] lg:text-lg">
                    {testimonial.text}
                  </p>
                  <img
                    className="h-auto w-auto"
                    alt="Rating"
                    src="/figmaAssets/rating.svg"
                  />
                  <div className="inline-flex flex-col items-start gap-1">
                    <h3 className="[font-family:'Playfair_Display',Helvetica] text-2xl font-normal tracking-[0] text-[#767e86]">
                      {testimonial.name}
                    </h3>
                    <p className="[font-family:'Rubik',Helvetica] text-lg font-normal tracking-[0] text-[#767e86]">
                      {testimonial.role}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="flex w-full justify-end">
            <Button
              type="button"
              variant="ghost"
              className="h-auto p-0 hover:bg-transparent"
              aria-label="View testimonial navigation"
            >
              <img
                className="h-auto w-auto"
                alt="Arrow"
                src="/figmaAssets/arrow.svg"
              />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
