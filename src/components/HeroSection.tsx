import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const NAV_ITEMS: { label: string; chevron?: boolean }[] = [
  { label: "Features", chevron: true },
  { label: "Solutions" },
  { label: "Plans" },
  { label: "Learning", chevron: true },
];

const BRANDS = ["Vortex", "Nimbus", "Prysma", "Cirrus", "Kynder", "Halcyn"];

const HeroSection = () => {
  return (
    <section className="min-h-screen flex flex-col overflow-visible">
      {/* Navbar */}
      <header className="w-full">
        <nav className="w-full py-5 px-8 flex flex-row items-center justify-between">
          <img src={logo} alt="Logo" className="h-8 w-auto" />

          <div className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                className="flex items-center gap-1 text-foreground/90 hover:text-foreground transition-colors"
              >
                {item.label}
                {item.chevron && <ChevronDown className="w-4 h-4" />}
              </button>
            ))}
          </div>

          <Button variant="heroSecondary" className="rounded-full px-4 py-2">
            Sign Up
          </Button>
        </nav>
        <div className="mt-[3px] h-px w-full bg-gradient-to-r from-transparent via-foreground/20 to-transparent" />
      </header>

      {/* Hero content */}
      <div className="relative flex-1 flex items-center justify-center">
        {/* Blurred overlay shape behind content */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[984px] h-[527px] opacity-90 bg-gray-950 blur-[82px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative flex flex-col items-center text-center">
          <h1
            className="text-[220px] font-normal leading-[1.02] tracking-[-0.024em]"
            style={{ fontFamily: "'General Sans', sans-serif" }}
          >
            <span className="text-foreground">Power </span>
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(to left, #6366f1, #a855f7, #fcd34d)",
              }}
            >
              AI
            </span>
          </h1>

          <p className="text-hero-sub text-lg leading-8 max-w-md mt-[9px] opacity-80">
            The most powerful AI ever deployed
            <br />
            in talent acquisition
          </p>

          <Button
            variant="heroSecondary"
            className="px-[29px] py-[24px] mt-[25px]"
          >
            Schedule a Consult
          </Button>
        </div>
      </div>

      {/* Logo marquee */}
      <div className="pb-10">
        <div className="max-w-5xl mx-auto flex items-center gap-12 px-8">
          <p className="shrink-0 text-foreground/50 text-sm leading-6">
            Relied on by brands
            <br />
            across the globe
          </p>

          <div className="relative flex-1 overflow-hidden">
            <div className="flex w-max gap-16 animate-marquee">
              {[...BRANDS, ...BRANDS].map((name, i) => (
                <div key={`${name}-${i}`} className="flex items-center gap-3">
                  <div className="liquid-glass w-6 h-6 rounded-lg flex items-center justify-center text-xs text-foreground">
                    {name[0]}
                  </div>
                  <span className="text-base font-semibold text-foreground whitespace-nowrap">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
