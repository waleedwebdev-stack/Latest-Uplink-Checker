import Image from "next/image";

const PERFORMANCE_FEATURES = [
  {
    title: "Visual Uptime Timeline",
    description:
      "Review visual website availability timelines to understand when your monitored websites remained online or became unavailable. Compare periods of uptime and downtime over different monitoring time ranges.",
    icon: "M5 21V4M5 4h11l-2 4 2 4H5",
  },
  {
    title: "Historical Response Time Graphs",
    description:
      "Explore response time measurements through historical graphs and identify changes in website responsiveness. Review monitoring results across periods to see whether your websites respond consistently.",
    icon: "M12 3l8 9-8 9-8-9zM12 9v6",
  },
  {
    title: "Website Incident Tracking",
    description:
      "Review ongoing and previous website interruptions through individual incident records. Check each incident's duration and detect recurring availability issues that may warrant additional investigation.",
    icon: "M10.5 18a7.5 7.5 0 1 1 5.3-2.2L21 21",
  },
  {
    title: "Review Analytics Across Different Time Periods",
    description: null,
    icon: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    periods: [
      { label: "Last 24 Hours", text: "Recent website availability and response time changes" },
      { label: "Last 7 Days", text: "Weekly monitoring results and recent downtime incidents" },
      { label: "Last 30 Days", text: "Historical availability trends and recurring website interruptions" },
    ],
  },
];

function FeatureIcon({ d }: { d: string }) {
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
    >
      <path d={d} />
    </svg>
  );
}

export default function FeaturesSection() {
  return (
    <section
      id="performance"
      data-reveal
      className="w-full overflow-x-clip px-6 pb-0 pt-12 sm:pt-16 lg:px-12 lg:pt-20"
    >
      {/* Header */}
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="whitespace-nowrap text-[clamp(1.4rem,4.2vw,2.5rem)] font-bold leading-tight tracking-tight text-slate-900">
            Understand Website Performance Over Time
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Get a clearer picture of website reliability through historical monitoring information and visual
            performance graphs. Review availability trends, response times and past interruptions to identify
            website issues that need attention.
          </p>
        </div>

        <a
          href="#contact"
          className="group inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-lg border border-blue-500 bg-white px-5 text-sm font-medium text-blue-600 shadow-sm transition-colors hover:bg-blue-50 lg:self-auto"
        >
          Explore Automatic Website Monitoring
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </a>
      </div>

      {/* Body: mockup + feature list */}
      <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div data-reveal="left" className="mx-auto w-full max-w-[565px]">
          <Image
            src="/assets/performance.svg"
            alt="Website monitoring dashboard showing an active portfolio check, a countdown to the next automatic check and a validated URL"
            width={565}
            height={562}
            unoptimized
            className="h-auto w-full rounded-[26px]"
          />
        </div>

        <ul data-reveal="right" className="space-y-8">
          {PERFORMANCE_FEATURES.map((feature) => (
            <li key={feature.title} className="flex gap-4">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <FeatureIcon d={feature.icon} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
                {feature.description ? (
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {feature.description}
                  </p>
                ) : (
                  <ul className="mt-2 space-y-1.5">
                    {feature.periods?.map((period) => (
                      <li key={period.label} className="text-sm leading-relaxed text-slate-600 sm:text-base">
                        <span className="font-semibold text-slate-800">{period.label}</span>{" "}
                        <span>{period.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Footnote */}
      <div className="mt-12 rounded-xl border border-sky-100 bg-sky-50/60 px-6 py-5 text-sm leading-relaxed text-slate-600">
        Uptime percentages help you understand how consistently a website remains available. Response time graphs
        show changes in how quickly the website responds to monitoring requests. Together, these insights provide
        useful information when reviewing website reliability. Explore website uptime analytics and website downtime
        history for more detailed monitoring information.
      </div>
    </section>
  );
}
