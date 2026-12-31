export type FAQItem = {
  question: string;
  answer: string;
};

export const DEFAULT_FAQ_ITEMS: FAQItem[] = [
  {
    question: "What features does UpLink Checker offer?",
    answer:
      "UpLink Checker provides automatic website monitoring, downtime alerts, response time tracking, historical uptime analytics and multi-website management. It also includes search filters, tags and priority controls.",
  },
  {
    question: "How does automatic website monitoring work?",
    answer:
      "After you add a website URL, UpLink Checker runs scheduled availability checks and shows the time of the next check on your dashboard. You can review previous and upcoming checks without visiting each website manually.",
  },
  {
    question: "Can I check website availability manually?",
    answer:
      "Yes. Use the manual check option when you need an immediate status update for a website. Automatic checks continue to run on schedule in the background.",
  },
  {
    question: "Can I monitor multiple client websites?",
    answer:
      "Yes. Add multiple websites and URLs to one dashboard, and use identification tags to separate websites that belong to different clients or projects.",
  },
  {
    question: "Can I prioritize important websites?",
    answer:
      "Yes. Assign Normal, High or Critical priority levels to organize your websites by importance.",
  },
  {
    question: "What monitoring data can I review?",
    answer:
      "You can review uptime percentages, response times in milliseconds, historical response time graphs, incident records and the total duration of recorded downtime.",
  },
  {
    question: "Can I pause monitoring during website maintenance?",
    answer:
      "Yes. You can pause and resume monitoring whenever required, so planned maintenance does not need to be tracked as unexpected downtime.",
  },
  {
    question: "Does response time monitoring measure page loading speed?",
    answer:
      "Response time monitoring measures how quickly a website responds to UpLink Checker's monitoring requests, shown in milliseconds. It does not break down how long each page element takes to load.",
  },
  {
    question: "What happens if I stop using UpLink Checker?",
    answer:
      "Automatic monitoring and notifications pause after seven days of inactivity. Open the app regularly to keep them active.",
  },
  {
    question: "How do I receive website downtime notifications?",
    answer:
      "UpLink Checker sends push notifications to your device when a monitored website becomes unavailable. Make sure notification permissions are enabled for the app.",
  },
  {
    question: "Which Android devices support UpLink Checker?",
    answer:
      "UpLink Checker is available on Google Play for Android and on the App Store for iOS. Compatibility details, such as the minimum supported version, are listed on each store page.",
  },
];

function PlusMinusIcon() {
  return (
    <span aria-hidden="true" className="relative flex h-5 w-5 shrink-0 items-center justify-center text-blue-600">
      <span className="absolute h-0.5 w-4 rounded-full bg-current" />
      <span className="absolute h-4 w-0.5 rounded-full bg-current transition-transform duration-200 group-open:scale-y-0" />
    </span>
  );
}

export default function FAQSection({
  id = "faq",
  title = "Frequently Asked Questions",
  items = DEFAULT_FAQ_ITEMS,
  className = "",
}: {
  id?: string;
  title?: string;
  items?: FAQItem[];
  className?: string;
}) {
  return (
    <section id={id} data-reveal className={`w-full overflow-x-clip bg-white px-6 pb-12 pt-12 sm:pb-16 sm:pt-16 lg:px-12 lg:pb-20 lg:pt-16 ${className}`}>
      <h2 className="text-center text-[clamp(1.75rem,6vw,2.25rem)] font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.5rem]">
        {title}
      </h2>

      <div className="mt-10 grid w-full items-start gap-x-4 gap-y-3 md:grid-cols-2">
        {items.map((item, index) => (
          <details
            key={item.question}
            open={index === 0}
            className="group rounded-xl bg-[#f3f6fb] px-5 py-4 transition-colors open:bg-[#eaf2fe]"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-medium text-slate-900 [&::-webkit-details-marker]:hidden">
              <span className="text-base sm:text-[1.05rem]">{item.question}</span>
              <PlusMinusIcon />
            </summary>
            <p className="mt-3 pr-8 text-sm leading-relaxed text-slate-600 sm:text-base">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
