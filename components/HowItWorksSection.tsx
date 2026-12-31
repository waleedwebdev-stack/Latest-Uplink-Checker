import StoreBadges from "@/components/StoreBadges";

const HOW_IT_WORKS_STEPS = [
  {
    title: "Download the App",
    description:
      "Install UpLink Checker on your Android device and enable notification permissions. Make sure your device has an active internet connection before setting up website monitoring.",
    icon: "M7 3h10a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2zM12 17h.01M10 7h4",
  },
  {
    title: "Add Website URLs",
    description:
      "Enter a website name and valid URL, assign an identification tag and select a suitable priority level to organize the website within your monitoring dashboard.",
    icon: "M3 4h18v14H3zM3 8h18M7 12h4M7 15h2",
  },
  {
    title: "Start Website Monitoring",
    description:
      "UpLink Checker validates the website address and begins automatic availability checks. View current monitoring information and upcoming checks for your registered websites from the dashboard.",
    icon: "M12 3v4M12 17v4M3 12h4M17 12h4M12 8a4 4 0 100 8 4 4 0 000-8z",
  },
  {
    title: "Review Monitoring Results",
    description:
      "Receive notifications when monitored websites become unavailable. Review uptime statistics, response time graphs and recent incident records to understand historical website performance and recurring availability issues.",
    icon: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  },
];

function StepIcon({ d }: { d: string }) {
  return (
    <svg
      width="22"
      height="22"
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

export default function HowItWorksSection({ storeHref = "#contact" }: { storeHref?: string }) {
  return (
    <section
      id="how-it-works"
      data-reveal
      className="w-full overflow-x-clip px-6 pt-12 pb-0 text-center sm:pt-16 lg:px-12 lg:pt-16"
    >
      <h2 className="mx-auto max-w-3xl text-[clamp(1.75rem,6vw,2.25rem)] font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.5rem]">
        How UpLink Checker Works
      </h2>
      <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
        Start monitoring your important websites through a simple setup process. Add website URLs, enable
        notifications and consult detailed monitoring information directly from your Android phone.
      </p>

      <div className="mt-12 grid w-full gap-6 sm:grid-cols-2">
        {HOW_IT_WORKS_STEPS.map((step) => (
          <div
            key={step.title}
            className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-6 py-8 shadow-[0_6px_18px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_10px_24px_rgba(15,23,42,0.09)]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <StepIcon d={step.icon} />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-slate-900">{step.title}</h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
              {step.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <StoreBadges href={storeHref} />
      </div>
    </section>
  );
}
