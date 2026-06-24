import { Button } from "@/components/ui/button";

const navigationItems = [
  { label: "Home", active: true },
  { label: "Explore", active: false },
  { label: "Travel", active: false },
  { label: "Blog", active: false },
  { label: "Pricing", active: false },
];

export const SiteHeaderSection = (): JSX.Element => {
  return (
    <header className="relative z-10 w-full bg-transparent">
      <div className="mx-auto flex w-full max-w-[1920px] items-center justify-between px-6 py-4 sm:px-10 lg:px-[182px] lg:py-8">
        <a href="/" aria-label="Trevellian home" className="shrink-0">
          <img
            className="h-auto w-auto"
            alt="Logo"
            src="/figmaAssets/logo.svg"
          />
        </a>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center justify-center gap-6 lg:gap-8">
            {navigationItems.map((item) => (
              <li key={item.label}>
                <a
                  href="#"
                  aria-current={item.active ? "page" : undefined}
                  className={`inline-flex flex-col items-center justify-center gap-1 whitespace-nowrap [font-family:'Rubik',Helvetica] text-xl tracking-[0] leading-[normal] text-white transition-opacity hover:opacity-80 ${
                    item.active ? "font-medium" : "font-normal"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.active && (
                    <img
                      className="h-[3px] w-full"
                      alt="Underline"
                      src="/figmaAssets/underline.svg"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-4 lg:gap-9">
          <a
            href="#"
            className="[font-family:'Rubik',Helvetica] text-xl font-normal tracking-[0] leading-[normal] text-white whitespace-nowrap transition-opacity hover:opacity-80"
          >
            Login
          </a>
          <Button
            type="button"
            className="h-auto rounded-xl bg-[#ff7757] px-6 py-3 [font-family:'Rubik',Helvetica] text-lg font-normal text-white hover:bg-[#ff7757]/90 sm:px-8 sm:py-5 sm:text-xl"
          >
            Sign up
          </Button>
        </div>
      </div>
    </header>
  );
};
