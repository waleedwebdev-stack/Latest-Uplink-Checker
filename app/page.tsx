import Image from "next/image";
import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import RevealOnScroll from "@/components/RevealOnScroll";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import FAQSection from "@/components/FAQSection";
import ClosingBand from "@/components/ClosingBand";
import SiteFooter from "@/components/SiteFooter";

const FEATURE_CARDS = [
  {
    title: "Website Downtime Alerts",
    description: "Receive push notifications when automatic checks detect that a monitored website is unavailable.",
    icon: "M18 8a6 6 0 10-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9zM13.7 21a2 2 0 01-3.4 0",
    pos: { left: 18, top: 11.4, width: 42 },
  },
  {
    title: "Multiple Website Monitoring",
    description: "Monitor and manage multiple websites and important URLs from one centralized mobile dashboard.",
    icon: "M3 4h18v14H3zM3 8h18M7 12h4",
    pos: { left: 64, top: 17.3, width: 29.2 },
  },
  {
    title: "Website Uptime Monitoring",
    description: "Track website availability and uptime percentages to understand how consistently websites remain accessible.",
    icon: "M3 12h4l3-7 4 14 3-7h4",
    pos: { left: 17, top: 32.4, width: 36 },
  },
  {
    title: "Website Downtime History",
    description: "Review previous website outages, individual incident records and total duration of recorded downtime.",
    icon: "M6 4h12v16H6zM9 9h6M9 13h4",
    pos: { left: 60, top: 47, width: 29.5 },
  },
  {
    title: "Website Response Time Monitoring",
    description: "Track website response times in milliseconds and identify changes in responsiveness over time.",
    icon: "M12 7v5l3 3M12 3a9 9 0 100 18 9 9 0 000-18z",
    pos: { left: 14, top: 53, width: 36 },
  },
  {
    title: "Priority Management",
    description: "Assign Normal, High or Critical priority levels to organize websites by importance.",
    icon: "M3 3h8l10 10-8 8L3 11zM7 7h.01",
    pos: { left: 59, top: 78, width: 29.6 },
  },
];

const APP_FEATURES = [
  "Automatic website monitoring.",
  "Monitor multiple websites and URLs.",
  "Track uptime and response times.",
  "Review incidents and downtime history.",
  "Organize links by priority and tags.",
];

const STEPS = [
  {
    title: "Add Your Link",
    description: "Enter your website URL and assign a recognizable name.",
  },
  {
    title: "Set Your Priority",
    description: "Choose a priority level based on your website's importance.",
  },
  {
    title: "Start Monitoring",
    description: "Track website availability, review performance and receive downtime alerts.",
  },
];

const WHY_POINTS = [
  "Manage multiple websites from one dashboard.",
  "Identify website downtime through automatic checks.",
  "Organize important links using priorities and tags.",
  "Pause and resume monitoring whenever required.",
  "Access monitoring insights on Android and iOS.",
];

const ANALYTICS_POINTS = [
  "Response time in milliseconds",
  "Historical response time graphs",
  "Website uptime percentage",
  "Total downtime duration",
  "Website incident history",
];

function Icon({ d, className = "" }: { d: string; className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={d} />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-slate-900">
      <NavBar />
      <RevealOnScroll />

      <main className="flex-1">
        <HeroSection />

        {/* About the app */}
        <section id="about" data-reveal className="w-full overflow-x-clip px-6 py-12 sm:py-16 lg:px-12 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="relative xl:pl-16">
              <Image
                src="/assets/left-section-bg.svg"
                alt=""
                aria-hidden="true"
                width={93}
                height={200}
                unoptimized
                className="pointer-events-none absolute -left-12 -top-4 z-0 hidden w-[93px] select-none xl:block"
              />
              <p className="relative text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                About the app
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,8.2vw,2.25rem)] max-sm:leading-[1.15] font-bold tracking-tight sm:text-5xl">
                Monitor Your Websites from
                <span className="block text-blue-500">Anywhere</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                UpLink Checker is a website uptime monitoring app that helps individuals and businesses track website
                availability. Monitor important links, receive downtime notifications and review performance from one
                mobile dashboard.
              </p>

              <h3 className="mt-8 font-semibold text-slate-700">Everything in One Place</h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-6 text-base text-slate-600 sm:text-lg">
                {APP_FEATURES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <a
                href="#alerts"
                className="mt-8 inline-flex h-12 items-center rounded-lg bg-blue-600 px-6 text-base font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
              >
                Explore App Features
              </a>
            </div>

            <div data-reveal="right" className="relative mx-auto w-full max-w-[520px]">
              <Image
                src="/assets/cyier-bg-lines.svg"
                alt=""
                aria-hidden="true"
                width={1098}
                height={706}
                unoptimized
                className="pointer-events-none absolute left-[95%] top-[75%] z-0 w-[170%] max-w-none -translate-x-1/2 -translate-y-1/2 select-none"
              />
              <Image
                src="/assets/cyier-top-bg.svg"
                alt=""
                aria-hidden="true"
                width={150}
                height={150}
                unoptimized
                className="pointer-events-none absolute -right-8 top-0 z-0 w-28 select-none sm:-right-10 sm:w-36"
              />
              <Image
                src="/assets/cyier-bottom-bg.svg"
                alt=""
                aria-hidden="true"
                width={200}
                height={200}
                unoptimized
                className="pointer-events-none absolute -bottom-8 -left-8 z-0 w-32 select-none sm:w-44"
              />
              <Image
                src="/assets/cyier.svg"
                alt="UpLink Checker app showing Cyier uptime, response time and incidents on two iPhones"
                width={420}
                height={500}
                unoptimized
                className="relative z-10 h-auto w-full"
              />
            </div>
          </div>
        </section>

        {/* Key features */}
        <section id="alerts" data-reveal className="overflow-x-clip bg-white py-12 sm:py-16 lg:py-20">
          <div className="w-full px-6 text-center lg:px-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Key features
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-[clamp(1.75rem,8.2vw,2.25rem)] max-sm:leading-[1.15] font-bold leading-tight tracking-tight sm:text-5xl">
              Powerful Website
              <span className="block text-blue-500">Monitoring Features</span>
            </h2>
          </div>

          {/* Scattered layout on large screens */}
          <div className="relative mx-auto mt-0 hidden h-[720px] w-full xl:block">
            <Image
              src="/assets/hand-bg.svg"
              alt=""
              aria-hidden="true"
              width={200}
              height={200}
              unoptimized
              className="pointer-events-none absolute left-[32%] top-[61%] z-0 w-[10%] max-w-[190px] select-none"
            />
            <Image
              src="/assets/handheld-iphone.svg"
              alt="UpLink Checker uptime dashboard on an iPhone held in a hand"
              width={643}
              height={700}
              unoptimized
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[10%] h-auto w-[36%] max-w-[720px] -translate-x-1/2 select-none"
            />
            {FEATURE_CARDS.map((card) => (
              <div
                key={card.title}
                style={{
                  left: `${card.pos.left}%`,
                  top: `${card.pos.top}%`,
                  width: `min(${card.pos.width}%, ${card.title === "Website Downtime Alerts" ? 620 : card.title === "Website Uptime Monitoring" || card.title === "Website Response Time Monitoring" ? 560 : 480}px)`,
                }}
                className={`absolute flex gap-3 rounded-xl bg-[#f5f8fd] p-4 shadow-[0_6px_18px_rgba(15,23,42,0.06)] ${card.title === "Website Downtime Alerts" ? "-translate-x-24 min-[1367px]:translate-x-0 max-w-[26rem] min-[1367px]:max-w-none" : ""}`}
              >
                <div className="mt-0.5 shrink-0 text-blue-600">
                  <Icon d={card.icon} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{card.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{card.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Stacked layout on smaller screens */}
          <div className="mx-auto mt-12 grid max-w-6xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-12 xl:hidden">
            {FEATURE_CARDS.map((card) => (
              <div key={card.title} className="flex gap-4 rounded-xl bg-white p-5 shadow-md">
                <div className="mt-0.5 shrink-0 text-blue-600">
                  <Icon d={card.icon} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{card.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{card.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Getting started */}
        <section id="setup" data-reveal className="relative overflow-hidden bg-sky-50/70 pt-12 pb-12 sm:pt-16 sm:pb-0 lg:py-20">
          <Image
            src="/assets/cyier-bg-lines.svg"
            alt=""
            aria-hidden="true"
            width={1098}
            height={706}
            unoptimized
            className="pointer-events-none absolute -left-32 -top-40 z-0 w-[720px] max-w-none select-none"
          />
          <div className="grid w-full items-center gap-10 px-6 lg:grid-cols-2 lg:px-12">
            <div className="xl:pl-24">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Getting started
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,8.2vw,2.25rem)] max-sm:leading-[1.15] font-bold leading-tight tracking-tight sm:text-5xl">
                Start <span className="text-blue-500">Monitoring</span> in Three Simple Steps
              </h2>

              <ol className="mt-10 space-y-6">
                {STEPS.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-600">
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#515E74]">{step.title}</h3>
                      <p className="mt-1 text-slate-600">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="mt-8 max-w-md text-sm italic text-slate-500">
                Open the app regularly to keep monitoring and notifications active. Both pause after seven days of
                inactivity.
              </p>
            </div>

            <div data-reveal="right" className="flex justify-center">
              <Image
                src="/assets/landing/getting-started-visual.png"
                alt="Adding a link, choosing a priority and viewing an online status on the app"
                width={740}
                height={603}
                className="relative left-0 top-0 h-auto w-full max-w-[40rem] lg:left-6 lg:top-10 lg:max-w-[1120px] xl:left-16 xl:top-20"
              />
            </div>
          </div>
        </section>

        {/* Know when a link goes down */}
        <section data-reveal className="w-full px-4 py-12 sm:py-16 lg:px-6 lg:py-20">
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#3b82f6] via-[#2563eb] to-[#1d4ed8] px-6 pt-16 text-center text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-overlay"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
                maskImage: "linear-gradient(to right, black 0%, transparent 35%, transparent 65%, black 100%)",
                WebkitMaskImage: "linear-gradient(to right, black 0%, transparent 35%, transparent 65%, black 100%)",
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-56 select-none text-center text-[clamp(4rem,24vw,10rem)] font-black leading-none tracking-normal text-white/[0.14] md:tracking-widest md:text-[240px]"
            >
              <span className="block">Uplink</span>
              <span className="block">Checker</span>
            </span>

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-100">Downtime alerts</p>
              <h2 className="mt-3 text-[clamp(1.75rem,8.2vw,2.25rem)] max-sm:leading-[1.15] font-bold tracking-tight sm:text-5xl">
                Know When Your Website Goes Down
              </h2>
              <p className="mx-auto mt-4 max-w-[36rem] whitespace-normal text-blue-100 lg:max-w-none lg:whitespace-nowrap">
                Receive website downtime alerts when monitored links become unavailable and respond to interruptions
                sooner.
              </p>
            </div>

            <div data-reveal="zoom" className="relative mt-10 flex justify-center">
              <Image
                src="/assets/landing/know-link-down-phone-nobg.png"
                alt="Lock screen notification: Cyier is down"
                width={350}
                height={509}
                className="h-auto w-[min(300px,78vw)] sm:w-[350px]"
              />
            </div>
          </div>
        </section>

        {/* Why Uplink Checker */}
        <section data-reveal className="w-full px-6 pb-12 sm:pb-16 lg:px-12 lg:pb-20 xl:px-6">
          <div className="grid w-full items-center gap-10 lg:grid-cols-2">
            <Image
              data-reveal="left"
              src="/assets/landing/why-phones.png"
              alt="UpLink Checker add-link and filter screens on two iPhones"
              width={470}
              height={603}
              className="mx-auto h-auto w-full max-w-[470px]"
            />

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Why UpLink Checker?
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,8.2vw,2.25rem)] max-sm:leading-[1.15] font-bold leading-tight tracking-tight sm:text-5xl">
                Less Manual Checking.
                <span className="block text-blue-500">More Control.</span>
              </h2>
              <ul className="mt-8 list-disc space-y-2 pl-6 text-base text-slate-600 sm:text-lg">
                {WHY_POINTS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Monitoring & analytics */}
        <section id="analytics" data-reveal className="w-full px-6 pb-12 sm:pb-16 lg:px-12 lg:pb-20 xl:px-6">
          <div className="grid w-full items-center gap-10 lg:grid-cols-2">
            <div className="xl:pl-64">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Monitoring &amp; analytics
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,8.2vw,2.25rem)] max-sm:leading-[1.15] font-bold leading-tight tracking-tight sm:text-5xl">
                Understand Your Website
                <span className="block text-blue-500">Uptime Analytics</span>
              </h2>
              <p className="mt-6 text-base text-slate-600 sm:text-lg">
                Review website reliability and response time trends over the last 24 hours, 7 days and 30 days with
                detailed website uptime analytics.
              </p>
              <ul className="mt-4 list-disc space-y-1.5 pl-6 text-base text-slate-600 sm:text-lg">
                {ANALYTICS_POINTS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <Image
              data-reveal="right"
              src="/assets/go-beyond-mockup.svg"
              alt="UpLink Checker uptime analytics on an iPhone held in a hand"
              width={431}
              height={603}
              unoptimized
              className="mx-auto h-auto w-full max-w-[400px]"
            />
          </div>
        </section>

        {/* Website performance over time */}
        <FeaturesSection />

        {/* How it works */}
        <HowItWorksSection />

        {/* FAQs */}
        <FAQSection />

        <ClosingBand />
      </main>

      <SiteFooter />
    </div>
  );
}
