import { SmartQuoteWidget } from "@/components/widgets/SmartQuoteWidget";
import { TrustBar } from "@/components/widgets/TrustBar";
import { FleetShowcase } from "@/components/widgets/FleetShowcase";
import { PopularDestinations } from "@/components/widgets/PopularDestinations";
import { HowItWorks } from "@/components/widgets/HowItWorks";
import { Testimonials } from "@/components/widgets/Testimonials";
import { HeroBackgroundSlider } from "@/components/widgets/HeroBackgroundSlider";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full bg-zinc-50 pt-8 pb-32 md:pt-20 md:pb-36 2xl:pt-32 2xl:pb-48 overflow-hidden">
        {/* Background Slider */}
        <HeroBackgroundSlider />

        {/* Decorative Map Pattern (Optional now, maybe remove or keep as subtle overlay) */}
        {/* <div className="absolute inset-0 bg-[url('/patterns/topographic.svg')] opacity-[0.05] pointer-events-none mix-blend-multiply" /> */}

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="flex flex-col justify-center space-y-6 text-center lg:text-left pt-8 lg:pt-0">
              <h1 className="text-3xl md:text-4xl lg:text-5xl 2xl:text-6xl font-display font-semibold tracking-tight text-slate-900 leading-[1.1]">
                Reliable Taxi Service in{" "}
                <span className="text-orange-500">
                  Trivandrum
                </span>
              </h1>
              <p className="max-w-[600px] 2xl:max-w-3xl text-slate-500 md:text-lg font-normal mx-auto lg:mx-0 leading-relaxed">
                Safe, Clean & On-Time. Book in 30 Seconds.
              </p>
            </div>

            <div className="flex justify-center lg:justify-end w-full">
              <SmartQuoteWidget />
            </div>
          </div>
        </div>
      </section>

      {/* TrustBar (bg-white) */}
      <TrustBar />

      {/* Popular Destinations */}
      <PopularDestinations />

      {/* How It Works */}
      <HowItWorks />

      {/* Fleet Showcase */}
      <FleetShowcase />

      {/* Testimonials */}
      <Testimonials />

      {/* SEO Content Block */}
      <section className="py-16 bg-background border-t">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="text-2xl font-bold tracking-tighter text-primary font-display">
              Why We Are Trivandrum&apos;s Favorite Taxi Partner
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Looking for a <strong className="font-semibold text-foreground">taxi near me</strong> in Trivandrum?
              Mango Cabs has served Kerala for over 20 years. We pride ourselves on transparent pricing,
              professional drivers, and a fleet of well-maintained vehicles. Whether you need an
              airport pickup, a round-trip to Varkala, or just a quick city ride, we are your trusted travel companion.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Spacer for Mobile Sticky Footer */}
      <div className="h-20 md:hidden" />
    </div>
  );
}
