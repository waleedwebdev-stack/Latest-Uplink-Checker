import Image from "next/image";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import RevealOnScroll from "@/components/RevealOnScroll";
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

const CHECK_CARDS = [
  {
    title: "Automatic Uptime Checks",
    description:
      "UpLink Checker checks your websites automatically at scheduled intervals so you can spend less time opening each website yourself.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
        <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
        <path d="M21 3v5h-5" />
      </svg>
    ),
  },
  {
    title: "Website Status Tracking",
    description:
      "Check the latest availability status of your websites and quickly identify which links are online or currently unavailable.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7 15l3-4 3 2 4-5" />
      </svg>
    ),
  },
  {
    title: "Uptime Percentage Tracking",
    description:
      "See how often your website remained available during a selected period and understand how consistently visitors could reach it.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
        <path d="M19 5L5 19" />
        <circle cx="6.5" cy="6.5" r="2.5" />
        <circle cx="17.5" cy="17.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Back Online Notifications",
    description:
      "Get notified when a website becomes available again. Review how quickly it recovered and confirm that your important links are accessible once more.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
        <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" />
      </svg>
    ),
  },
  {
    title: "Incident Duration Details",
    description:
      "See how long each interruption lasted, from the moment a website went down until it came back up. Compare incident durations to understand the impact of each outage.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2.5 2M9 2h6" />
      </svg>
    ),
  },
  {
    title: "Alert History",
    description:
      "Review previous downtime notifications and incident records for each monitored website. Use the history to investigate patterns and communicate outages with clients or your team.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <path d="M3 3v5h5" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
];

const TRACK_FEATURES = [
  {
    title: "Check Your Website Status",
    description:
      "View the latest monitoring results for each website and see when the next automatic availability check is scheduled.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" {...stroke}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7 15l3-4 3 2 4-5" />
      </svg>
    ),
  },
  {
    title: "Keep Important Websites in View",
    description:
      "Pin frequently visited websites and assign Normal, High or Critical priority levels to organize links by importance.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" {...stroke}>
        <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
      </svg>
    ),
  },
  {
    title: "Know When Your Website Goes Down",
    description:
      "Enable website downtime alerts to receive mobile notifications when UpLink Checker detects that one of your monitored websites is unavailable.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" {...stroke}>
        <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" />
      </svg>
    ),
  },
];

const RELIABILITY_FEATURES = [
  {
    title: "Website Uptime Percentage",
    description:
      "Review the percentage of time your website remained available and see how its reliability changed during the selected monitoring period.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" {...stroke}>
        <path d="M19 5L5 19" />
        <circle cx="6.5" cy="6.5" r="2.5" />
        <circle cx="17.5" cy="17.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Visual Uptime Timeline",
    description:
      "Follow your website availability through a visual timeline that makes it easier to identify periods of downtime and recovery.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" {...stroke}>
        <path d="M4 20V4M4 20h16M8 16v-4M12 16V9M16 16v-6" />
      </svg>
    ),
  },
  {
    title: "Historical Website Availability",
    description:
      "Review monitoring results for the last 24 hours, 7 days and 30 days to identify repeated interruptions over different periods.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" {...stroke}>
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <path d="M3 3v5h5" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: "Total Downtime Duration",
    description:
      "Find out how long your website remained unavailable and review individual incidents to understand how much each outage affected availability.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" {...stroke}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
];

// Listed in reading order; the FAQ grid fills row by row.
const ALERT_FAQ_ITEMS = [
  {
    question: "What is website uptime monitoring?",
    answer:
      "Website uptime monitoring is the process of regularly checking whether a website is available. It helps website owners identify downtime and understand how consistently their websites remain accessible.",
  },
  {
    question: "How does UpLink Checker monitor website uptime?",
    answer:
      "After you add a website URL, UpLink Checker runs scheduled availability checks and records the result of each check, so you can see when a website was available and when it was not.",
  },
  {
    question: "What is a good website uptime percentage?",
    answer:
      "Uptime targets are usually expressed as percentages such as 99.9%. Compare your monitoring results with the target you need, since even small differences add up to significant downtime over a month.",
  },
  {
    question: "Can I monitor website uptime from my phone?",
    answer:
      "Yes. UpLink Checker is available on Google Play and the App Store, so you can follow your websites' status while you are away from your computer.",
  },
  {
    question: "Can I check my website manually?",
    answer:
      "Yes. Use the manual check option when you need an immediate status update. Automatic checks continue to run on schedule.",
  },
  {
    question: "Can I monitor multiple websites at the same time?",
    answer:
      "Yes. Add several websites to one dashboard and use identification tags and priorities to keep them organized.",
  },
  {
    question: "What happens if I stop using UpLink Checker?",
    answer:
      "Your monitoring stops once you stop using the app. You can return at any time and review the monitoring history that was recorded before.",
  },
  {
    question: "Can I pause website uptime monitoring?",
    answer:
      "Yes. You can pause monitoring for a website when maintenance is planned, and resume it when the work is finished.",
  },
  {
    question: "How do I receive website downtime notifications?",
    answer:
      "When a scheduled check detects that a website is unavailable, UpLink Checker sends a push notification to your smartphone, and another notification when the website is back online.",
  },
];

function CheckCard({ title, description, icon }: { title: string; description: string; icon: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">{icon}</div>
      <h3 className="mt-5 text-base font-semibold leading-snug text-slate-900">{title}</h3>
      <p className="mt-3 text-xs leading-relaxed text-slate-500 sm:text-sm">{description}</p>
    </div>
  );
}

function ShowcaseCard({
  title,
  description,
  image,
  alt,
}: {
  title: string;
  description: string;
  image: string;
  alt: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md">
      <div className="overflow-hidden rounded-xl bg-blue-50/60 p-4">
        <Image src={image} alt={alt} width={378} height={142} unoptimized className="h-auto w-full" />
      </div>
      <div className="mt-6 flex items-center justify-between gap-4">
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <svg viewBox="0 0 24 24" className="h-4 w-4" {...stroke}>
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-500">{description}</p>
    </div>
  );
}

export default function AlertsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-slate-900">
      <NavBar />
      <RevealOnScroll />

      <main className="flex-1">
        {/* Hero */}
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
                Website Uptime
                <span className="block text-blue-600">Monitoring</span>
              </h1>

              <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate-600">
                Know when your website goes offline without having to check it yourself. UpLink Checker monitors your
                website availability, tracks uptime percentages and sends downtime notifications directly to your phone.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/#contact" aria-label="Get it on Google Play" className="transition-transform hover:-translate-y-0.5">
                  <Image
                    src="/assets/google-play.svg"
                    alt=""
                    width={152}
                    height={46}
                    unoptimized
                    className="h-[46px] w-auto"
                  />
                </Link>
                <Link href="/#contact" aria-label="Download on the App Store" className="transition-transform hover:-translate-y-0.5">
                  <Image
                    src="/assets/apple-store.svg"
                    alt=""
                    width={138}
                    height={46}
                    unoptimized
                    className="h-[46px] w-auto"
                  />
                </Link>
              </div>
            </div>

            <div className="relative mx-auto flex w-full max-w-[420px] justify-center lg:translate-y-24 lg:scale-110">
              <Image
                src="/assets/Artboard.svg"
                alt="UpLink Checker app showing a website with 100 percent uptime, two incidents, response time graph and incident list"
                width={366}
                height={579}
                unoptimized
                className="h-auto w-full max-w-[380px] drop-shadow-2xl"
              />
            </div>
          </div>
        </section>

        {/* Availability checks */}
        <section className="bg-white px-6 py-20 lg:px-12 lg:py-28">
          <div className="w-full">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Monitor Website Availability With Ease
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                Your website can go offline while you are busy working or away from your computer. UpLink Checker
                performs regular availability checks so you can follow your website status throughout the day.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CHECK_CARDS.map((card) => (
                <CheckCard key={card.title} {...card} />
              ))}
            </div>
          </div>
        </section>

        {/* Track website uptime */}
        <section className="bg-white px-6 py-20 lg:px-12 lg:py-28">
          <div className="grid w-full items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                Track Website Uptime From Your Phone
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                Check your websites while travelling, working with clients or away from your desk. UpLink Checker brings
                your monitored links and availability information into one mobile dashboard.
              </p>

              <ul className="mt-10 space-y-7">
                {TRACK_FEATURES.map((f) => (
                  <li key={f.title} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      {f.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{f.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-500">{f.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex w-full justify-center">
              <Image
                src="/assets/track-website.svg"
                alt="UpLink Checker on a phone showing the monitored websites list and the add link form"
                width={570}
                height={526}
                unoptimized
                className="h-auto w-full max-w-[640px]"
              />
            </div>
          </div>
        </section>

        {/* Website uptime reliability */}
        <section className="bg-slate-50 px-6 py-20 lg:px-12 lg:py-28">
          <div className="flex w-full flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                Understand Your Website Uptime and Reliability
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
                A website may be working when you open it but could have been unavailable earlier. Your monitoring
                history helps you understand what happened between visits.
              </p>
            </div>
            <a
              href="#"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-2.5 text-sm font-semibold text-blue-600 shadow-sm transition-colors hover:bg-blue-50"
            >
              Explore Website Uptime Analytics
              <svg viewBox="0 0 24 24" className="h-4 w-4" {...stroke}>
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </a>
          </div>

          <div className="mt-14 grid w-full items-center gap-12 lg:grid-cols-2">
            <div className="flex w-full justify-center">
              <Image
                src="/assets/uptime-reliability.svg"
                alt="UpLink Checker showing website uptime at 99.8 percent, a timeline of availability and a list of recent incidents"
                width={570}
                height={526}
                unoptimized
                className="h-auto w-full max-w-[640px]"
              />
            </div>

            <ul className="space-y-8">
              {RELIABILITY_FEATURES.map((f) => (
                <li key={f.title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500">{f.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Uptime percentage meaning */}
        <section className="bg-white px-6 py-20 lg:px-12 lg:py-28">
          <div className="w-full text-center">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              What Your Website Uptime Percentage Means
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
              Uptime percentage shows how much of the time your website was available. Even small differences add up to
              significant downtime over a month.
            </p>
          </div>

          <div className="mt-14 grid w-full gap-8 lg:grid-cols-[453fr_805fr]">
            <Image
              src="/assets/downtime-example.svg"
              alt="A 99.9 percent uptime card showing about 43 minutes and 12 seconds of downtime in 30 days"
              width={453}
              height={366}
              unoptimized
              className="h-auto w-full"
            />
            <Image
              src="/assets/downtime-comparison.svg"
              alt="A table comparing downtime in 30 days for different uptime percentages"
              width={805}
              height={366}
              unoptimized
              className="h-auto w-full"
            />
          </div>

          <div className="mt-8 flex w-full items-start gap-4 rounded-2xl border border-blue-100 bg-blue-50/60 p-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
              <svg viewBox="0 0 24 24" className="h-5 w-5" {...stroke}>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v4M12 16h.01" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Review your downtime history</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Check your monitoring history to see when outages happened and how long each one lasted, so you can
                compare your real availability with your uptime target.
              </p>
            </div>
          </div>
        </section>

        {/* How to monitor website uptime */}
        <section className="bg-slate-50 px-6 py-20 lg:px-12 lg:py-28">
          <div className="grid w-full items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                How to Monitor Website Uptime With UpLink Checker
              </h2>

              <ol className="mt-10 space-y-7">
                <li className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Download UpLink Checker</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500">
                      Get the app from Google Play or the App Store and sign in to start.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Add Your Website</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500">
                      Enter the address of each website you want to monitor.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Start Uptime Monitoring</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500">
                      UpLink Checker starts checking your website availability automatically.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Review Monitoring Results</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500">
                      See uptime status, downtime duration and history whenever you need them.
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="flex w-full justify-center">
              <Image
                src="/assets/monitoring.svg"
                alt="UpLink Checker phone screen showing website monitoring results"
                width={570}
                height={522}
                unoptimized
                className="h-auto w-full max-w-[640px]"
              />
            </div>
          </div>
        </section>

        {/* Explore more monitoring features */}
        <section className="bg-white px-6 py-20 lg:px-12 lg:py-28">
          <div className="w-full">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Explore More Website Monitoring Features
              </h2>
              <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
                UpLink Checker gives you several ways to follow website availability, organize important links and
                understand previous monitoring results.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <ShowcaseCard
                title="Automatic Website Monitoring"
                description="Follow scheduled availability checks and view upcoming checks without opening every website throughout the day."
                image="/assets/automatic-check.svg"
                alt="Automatic check card showing a scheduled uptime check"
              />
              <ShowcaseCard
                title="Website Downtime Alerts"
                description="Receive push notifications on your smartphone whenever a scheduled check detects that your monitored website is unavailable."
                image="/assets/down-online.svg"
                alt="Downtime alert card showing a website down notification and a website back online notification"
              />
              <ShowcaseCard
                title="Multiple Website Monitoring"
                description="Organize personal websites, business pages and client links together using priorities, identification tags and convenient filtering options."
                image="/assets/my-website.svg"
                alt="My websites card listing several monitored websites with status and priority"
              />
              <ShowcaseCard
                title="Response Time Monitoring"
                description="Track website response times in milliseconds and review graphs to understand when your website started responding more slowly."
                image="/assets/response-time-monitoring.svg"
                alt="Response time card showing average response time and a response time graph"
              />
              <ShowcaseCard
                title="Uptime Analytics"
                description="Review website availability statistics, uptime percentages and historical monitoring results to understand changes in your website reliability."
                image="/assets/uptime-analytics.svg"
                alt="Uptime analytics card showing 99.9 percent website uptime and a 30 day status bar"
              />
              <ShowcaseCard
                title="Downtime History"
                description="Review previous website outages and individual incident durations to understand how frequently your website experienced availability problems."
                image="/assets/downtime-history.svg"
                alt="Downtime history card listing a website recovery and an unavailable incident"
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <FAQSection
          id="alerts-faq"
          title="Frequently Asked Question"
          items={ALERT_FAQ_ITEMS}
        />

        <ClosingBand homeHref="/" />
      </main>

      <SiteFooter homeHref="/" />
    </div>
  );
}
