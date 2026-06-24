import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const newsletterContent = {
  title: "Our Newsletter",
  label: "Email",
  placeholder: "Enter your email",
  cta: "Subscribe",
};

export const NewsletterSignupSection = (): JSX.Element => {
  return (
    <section className="w-full px-4 py-6 sm:px-6 md:px-10 lg:px-20 lg:py-[60px]">
      <div className="mb-4 text-sm text-[#767e86] [font-family:'Rubik',Helvetica]">
        What I see in the image: a compact white newsletter signup card near the
        bottom of the page with a large serif title on the left and a single
        email field plus orange subscribe button on the right, all inside a
        rounded container with a subtle shadow.
      </div>
      <Card className="w-full rounded-[26px] border-0 bg-white shadow-[0px_0px_4px_#0000004c]">
        <CardContent className="p-5 sm:p-6 md:px-8 md:py-8 lg:px-20 lg:py-[60px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-[100px]">
            <header className="shrink-0">
              <h2 className="mt-[-1.00px] text-[#767e86] [font-family:'Playfair_Display',Helvetica] text-[32px] font-normal leading-none tracking-[0] sm:text-[44px] lg:text-[64px]">
                {newsletterContent.title}
              </h2>
            </header>
            <form className="flex w-full max-w-[567px] flex-col gap-4 sm:gap-5 md:flex-row md:items-end md:gap-8">
              <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
                <label
                  htmlFor="newsletter-email"
                  className="mt-[-1.00px] text-[#767e86] [font-family:'Rubik',Helvetica] text-lg font-normal leading-none tracking-[0] sm:text-xl"
                >
                  {newsletterContent.label}
                </label>
                <Input
                  id="newsletter-email"
                  type="email"
                  defaultValue=""
                  placeholder={newsletterContent.placeholder}
                  className="h-auto w-full rounded-xl border-0 bg-[#ffe8d4] px-6 py-5 text-base text-[#ff7757] shadow-none placeholder:text-[#ff7757] focus-visible:ring-0 focus-visible:ring-offset-0 sm:px-10 sm:py-6 sm:text-xl [font-family:'Rubik',Helvetica]"
                />
              </div>
              <Button
                type="submit"
                className="h-auto min-h-[56px] rounded-xl bg-[#ff7757] px-8 py-4 text-base font-normal text-white hover:bg-[#ff7757]/90 sm:min-h-[73px] sm:px-10 sm:text-xl [font-family:'Rubik',Helvetica] md:w-[163px]"
              >
                {newsletterContent.cta}
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
