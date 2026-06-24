import { Card, CardContent } from "@/components/ui/card";

const menuItems = ["Home", "Explore", "Travel", "Blog", "Pricing"];

const informationItems = [
  "Destinations",
  "Supports",
  "Terms & Conditions",
  "Privacy",
];

const contactItems = [
  "+123 456 789",
  "info@travellian.com",
  "1245, New Yourk, USA",
];

export const SiteFooterSection = (): JSX.Element => {
  return (
    <footer className="w-full bg-[#172432] px-6 py-12 sm:px-10 lg:px-[182px] lg:pt-16 lg:pb-[70px]">
      <Card className="mx-auto w-full max-w-[1556px] border-0 bg-transparent shadow-none">
        <CardContent className="p-0">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,minmax(0,1fr))] lg:gap-8">
            <section className="flex flex-col items-start gap-4">
              <img
                className="h-auto w-auto"
                alt="Logo"
                src="/figmaAssets/logo.svg"
              />
              <p className="[font-family:'Rubik',Helvetica] text-sm font-normal leading-[normal] tracking-[0] text-white">
                Copyright © Travellian 2020 All rights reserved
              </p>
            </section>
            <nav
              aria-label="Footer menu"
              className="flex flex-col items-start gap-4"
            >
              <h2 className="[font-family:'Rubik',Helvetica] text-2xl font-medium leading-[normal] tracking-[0] text-white">
                Menu
              </h2>
              <ul className="flex flex-col items-start gap-3">
                {menuItems.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      className="[font-family:'Rubik',Helvetica] h-auto whitespace-nowrap text-left text-lg font-normal leading-[normal] tracking-[0] text-white transition-opacity hover:opacity-80"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
            <section className="flex flex-col items-start gap-4">
              <h2 className="[font-family:'Rubik',Helvetica] text-2xl font-medium leading-[normal] tracking-[0] text-white">
                Information
              </h2>
              <ul className="flex flex-col items-start gap-3">
                {informationItems.map((item) => (
                  <li
                    key={item}
                    className="[font-family:'Rubik',Helvetica] whitespace-nowrap text-lg font-normal leading-[normal] tracking-[0] text-white"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            <address className="not-italic">
              <div className="flex flex-col items-start gap-4">
                <h2 className="[font-family:'Rubik',Helvetica] text-2xl font-medium leading-[normal] tracking-[0] text-white">
                  Contact Info
                </h2>
                <ul className="flex flex-col items-start gap-3">
                  {contactItems.map((item) => (
                    <li
                      key={item}
                      className="[font-family:'Rubik',Helvetica] whitespace-nowrap text-lg font-normal leading-[normal] tracking-[0] text-white"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </address>
            <section className="flex flex-col items-start gap-4">
              <h2 className="[font-family:'Rubik',Helvetica] text-2xl font-medium leading-[normal] tracking-[0] text-white">
                Follow us on
              </h2>
              <img
                className="h-auto w-auto max-w-full"
                alt="Social icon"
                src="/figmaAssets/social-icon.svg"
              />
            </section>
          </div>
        </CardContent>
      </Card>
    </footer>
  );
};
