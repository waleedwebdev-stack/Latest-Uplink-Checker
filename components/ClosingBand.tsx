import StoreBadges from "@/components/StoreBadges";

// homeHref is "" on the home page and "/" on other pages, so in-page anchors resolve correctly.
export default function ClosingBand({ homeHref = "" }: { homeHref?: string }) {
  return (
    <section
      id="contact"
      className="bg-linear-to-r from-[#2f80f5] to-[#2d6fd6] py-12 text-center text-white sm:py-16 lg:py-20"
    >
      <h2 className="px-6 text-[clamp(1.75rem,8.2vw,2.25rem)] font-bold tracking-tight max-sm:leading-[1.15] sm:text-5xl lg:px-0">
        Keep Your Websites Connected
      </h2>
      <p className="mx-auto mt-4 max-w-2xl px-6 text-base italic text-blue-50 sm:text-lg lg:px-0">
        Monitor website availability and performance from anywhere with UpLink Checker for Android and iOS.
      </p>
      <div className="mt-8">
        <StoreBadges href={`${homeHref}#contact`} />
      </div>
    </section>
  );
}
