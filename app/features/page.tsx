import Image from "next/image";
import NavBar from "@/components/NavBar";
import RevealOnScroll from "@/components/RevealOnScroll";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import FAQSection from "@/components/FAQSection";
import ClosingBand from "@/components/ClosingBand";
import SiteFooter from "@/components/SiteFooter";
import type { ReactNode } from "react";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const FEATURE_ROW_ONE = [
  {
    title: "Website Uptime Monitoring",
    description:
      "Track website availability and uptime percentages to understand how consistently your websites remain accessible. Check current status and review monitoring information to identify downtime.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M8 21h8M12 17v4" />
        <path d="M7 12l2-2 2 2 2-3 2 2 2-1" />
      </svg>
    ),
  },
  {
    title: "Automatic Website Monitoring",
    description:
      "Monitor important website URLs through scheduled availability checks. View information about previous and upcoming checks while reducing the time spent manually visiting each website to confirm its availability.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <path d="M3 3v5h5" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: "Website Downtime Alerts",
    description:
      "Receive push notifications when monitored websites become unavailable. Stay informed about unexpected interruptions and use timely monitoring information to investigate potential availability issues affecting your important online services.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
        <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" />
      </svg>
    ),
  },
];

const FEATURE_ROW_TWO = [
  {
    title: "Multiple Website Monitoring",
    description:
      "Manage multiple websites and important links from one central dashboard. Organize business websites, personal projects and client links by importance using identification tags and priority levels.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
        <rect x="7" y="3" width="13" height="16" rx="2" />
        <path d="M4 7v12a2 2 0 0 0 2 2h11" />
        <path d="M11 8h5M11 12h5" />
      </svg>
    ),
  },
  {
    title: "Website Response Time Monitoring",
    description:
      "Measure website response times in milliseconds and review responsiveness changes with detailed graphs. Compare historical monitoring results to identify periods when your websites take longer to respond.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
        <path d="M4 16a8 8 0 1 1 16 0" />
        <path d="M12 16l4-4" />
      </svg>
    ),
  },
  {
    title: "Website Uptime Analytics",
    description:
      "Review detailed website uptime percentages, availability statistics and visual monitoring timelines. Access historical data for the last 24 hours, seven days and 30 days to understand website reliability.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </svg>
    ),
  },
  {
    title: "Website Downtime History",
    description:
      "Explore previous website outages, individual incident records and ongoing interruptions. Review downtime duration and historical availability information to understand how frequently your important websites experience interruptions.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <path d="M3 3v5h5" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
];

const MANAGE_POINTS = [
  {
    title: "Website Priority Management",
    description:
      "Assign Normal, High or Critical priority levels to your monitored websites. Identify essential business pages and organize your monitoring list by each website's importance.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" {...stroke}>
        <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
      </svg>
    ),
  },
  {
    title: "Website Identification Tags",
    description:
      "Add identification tags to distinguish websites for different clients, businesses, personal projects. Keep related websites organized and make your monitoring dashboard easier to navigate and manage.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" {...stroke}>
        <path d="M12 3l8 9-8 9-8-9 8-9z" />
      </svg>
    ),
  },
  {
    title: "Search, Sort and Filter",
    description:
      "Find specific websites using the search function and organize your monitoring list through sorting and filtering options. View websites by availability, priority level or alphabetical order.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" {...stroke}>
        <circle cx="10.5" cy="10.5" r="6" />
        <path d="M15 15l5 5" />
      </svg>
    ),
  },
  {
    title: "Pin Important Websites",
    description:
      "Keep frequently monitored websites at the top of your list using the pinning feature. Access important business websites and client projects without searching through your entire monitoring dashboard.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" {...stroke}>
        <path d="M4 12h16" />
      </svg>
    ),
  },
  {
    title: "Light and Dark Mode",
    description:
      "Personalize the appearance of your monitoring dashboard using light, dark or system theme preferences. Choose an interface that suits your viewing preferences while managing websites throughout the day.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" {...stroke}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
      </svg>
    ),
  },
];

function FeatureCard({ title, description, icon }: { title: string; description: string; icon: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">{icon}</div>
      <h3 className="mt-5 text-lg font-semibold leading-snug text-slate-900">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-500">{description}</p>
    </div>
  );
}

export default function FeaturesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-slate-900">
      <NavBar />
      <RevealOnScroll />

      <main className="flex-1">
        <section className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-gradient-to-b from-white via-sky-50 to-blue-100">
          <Image
            src="/assets/hero-bg-lines.svg"
            alt=""
            aria-hidden="true"
            width={1809}
            height={865}
            unoptimized
            className="pointer-events-none absolute -bottom-[58%] -right-[8%] w-[95vw] max-w-none select-none"
          />

          <div className="relative grid w-full items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-12 lg:py-28">
            <div className="lg:-translate-y-28">
              <h1 className="text-5xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-6xl">
                Website Monitoring
                <span className="block text-blue-600">Tool for Android</span>
              </h1>

              <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate-600">
                UpLink Checker brings website uptime tracking, automatic availability checks and downtime alerts
                together in one Android application.
              </p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
                Monitor multiple websites, manage key links and review detailed performance statistics to stay
                informed about your online projects&apos; availability.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="/#contact" aria-label="Get it on Google Play" className="transition-transform hover:-translate-y-0.5">
                  <Image
                    src="/assets/google-play.svg"
                    alt=""
                    width={152}
                    height={46}
                    unoptimized
                    className="h-[46px] w-auto"
                  />
                </a>
                <a href="/#contact" aria-label="Download on the App Store" className="transition-transform hover:-translate-y-0.5">
                  <Image
                    src="/assets/apple-store.svg"
                    alt=""
                    width={138}
                    height={46}
                    unoptimized
                    className="h-[46px] w-auto"
                  />
                </a>
              </div>
            </div>

            <div className="relative mx-auto h-[800px] w-full max-w-[720px] lg:translate-y-24 lg:scale-125 min-[1367px]:max-[1600px]:scale-100">
              <Image
                src="/assets/handheld-iphone.svg"
                alt="UpLink Checker Android app showing a monitored portfolio with uptime and incidents"
                width={643}
                height={700}
                unoptimized
                className="absolute left-1/2 top-0 h-auto w-full -translate-x-1/2"
              />

              <Image
                src="/assets/seven-days.svg"
                alt="Website uptime 99.8 percent over the last 7 days"
                width={257}
                height={132}
                unoptimized
                className="absolute left-0 top-[14%] z-10 h-auto w-56 drop-shadow-xl sm:w-72"
              />

              <Image
                src="/assets/schedule.svg"
                alt="Next scheduled check in 02:34 remaining"
                width={257}
                height={132}
                unoptimized
                className="absolute bottom-[12%] right-0 z-10 h-auto w-56 drop-shadow-xl sm:w-72 min-[1367px]:max-[1600px]:w-28"
              />
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-20 lg:px-12 lg:py-28">
          <div className="w-full">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Explore Our Website Monitoring Features
              </h2>
              <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
                UpLink Checker supplies essential website monitoring tools to manage website availability and understand
                performance. Explore features that help website owners, developers, and businesses track their important
                websites.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {FEATURE_ROW_ONE.map((card) => (
                <FeatureCard key={card.title} {...card} />
              ))}
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {FEATURE_ROW_TWO.map((card) => (
                <FeatureCard key={card.title} {...card} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 px-6 py-20 lg:px-12 lg:py-28">
          <div className="w-full">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Manage All Your Websites with Ease
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Organize important websites and access their monitoring information from a single dashboard. UpLink
                  Checker provides practical management tools to help you handle multiple websites without losing track
                  of important links.
                </p>
              </div>
              <a
                href="/#overview"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-blue-200 bg-white px-5 py-2.5 text-sm font-medium text-blue-600 shadow-sm transition-colors hover:bg-blue-50"
              >
                Explore Multiple Website Monitoring
                <span aria-hidden="true">&#8599;</span>
              </a>
            </div>

            <div className="mt-14 grid items-start gap-12 lg:grid-cols-2">
              <ul className="flex flex-col gap-7">
                {MANAGE_POINTS.map((point) => (
                  <li key={point.title} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      {point.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{point.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-500">{point.description}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex justify-center">
                <Image
                  src="/assets/manage-with-ease.svg"
                  alt="UpLink Checker dashboard showing websites, status and appearance settings"
                  width={565}
                  height={588}
                  unoptimized
                  className="h-auto w-full max-w-[565px]"
                />
              </div>
            </div>

            <div className="mt-12 rounded-xl border border-slate-200 bg-white px-6 py-5 text-sm leading-relaxed text-slate-600">
              For agencies managing several client projects, tags can help separate websites belonging to different
              clients. Priority levels make it easier to identify essential pages such as business homepages and online
              storefronts.
            </div>
          </div>
        </section>

        <FeaturesSection />

        <HowItWorksSection storeHref="/#contact" />

        <FAQSection id="features-faq" />

        <ClosingBand homeHref="/" />
      </main>

      <SiteFooter homeHref="/" />
    </div>
  );
}
