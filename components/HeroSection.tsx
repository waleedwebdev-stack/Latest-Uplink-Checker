import Image from "next/image";

const HeroSection = () => {
  return (
    <section
      id="overview"
      className="relative flex h-auto min-h-0 flex-col overflow-hidden bg-gradient-to-b from-white via-sky-50 to-blue-100 lg:h-[calc(100svh-4rem)] lg:min-h-[56rem] lg:max-h-[64rem] min-[1367px]:min-h-[640px] min-[1367px]:max-h-none"
    >
      {/* Concentric background lines */}
      <Image
        src="/assets/hero-bg-lines.svg"
        alt=""
        aria-hidden="true"
        width={1809}
        height={865}
        unoptimized
        className="hero-fade-in pointer-events-none absolute left-1/2 top-[92%] w-[120vw] max-w-none -translate-x-1/2 -translate-y-1/2 select-none"
      />

      {/* Decorative dots */}
      <span
        aria-hidden="true"
        style={{ animationDelay: "1.2s" }}
        className="hero-pulse absolute left-[77%] top-[60%] hidden h-2 w-2 rounded-full bg-blue-600 md:block lg:h-2.5 lg:w-2.5"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-10 text-center">
        <p
          style={{ animationDelay: "0s" }}
          className="hero-fade-up text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 sm:text-base"
        >
          Website &amp; URL monitoring
        </p>
        <h1
          style={{ animationDelay: "0.1s" }}
          className="hero-fade-up mx-auto mt-4 max-w-none text-[clamp(2.25rem,11.5vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-7xl"
        >
          <span className="block lg:whitespace-nowrap">
            <span className="hero-shimmer bg-gradient-to-r from-blue-600 via-sky-400 to-blue-600 bg-[length:200%_auto] bg-clip-text text-transparent">
              Website Monitoring
            </span>{" "}
            App
          </span>
          <span className="block">for Android and iOS</span>
        </h1>
        <p
          style={{ animationDelay: "0.25s" }}
          className="hero-fade-up mx-auto mt-5 max-w-xl text-base text-slate-600 sm:text-xl lg:max-w-none lg:whitespace-nowrap"
        >
          Track uptime, monitor response times and receive downtime alerts directly from your phone.
        </p>

        {/* Store badges */}
        <div
          style={{ animationDelay: "0.4s" }}
          className="hero-fade-up mt-6 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#contact"
            aria-label="Get it on Google Play"
            className="transition-transform hover:-translate-y-0.5"
          >
            <Image
              src="/assets/google-play.svg"
              alt=""
              width={152}
              height={46}
              unoptimized
              className="h-[46px] w-auto max-[359px]:h-[38px]"
            />
          </a>
          <a
            href="#contact"
            aria-label="Download on the App Store"
            className="transition-transform hover:-translate-y-0.5"
          >
            <Image
              src="/assets/apple-store.svg"
              alt=""
              width={138}
              height={46}
              unoptimized
              className="h-[46px] w-auto max-[359px]:h-[38px]"
            />
          </a>
        </div>
      </div>

      {/* Product visual: fills the rest of the first screen and is cropped at the bottom */}
      <div className="relative z-10 mx-auto mt-8 w-full max-w-6xl flex-1">
        <span
          aria-hidden="true"
          className="hero-glow pointer-events-none absolute left-1/2 top-1/4 h-64 w-3/5 -translate-x-1/2 rounded-full bg-blue-400/30 blur-3xl"
        />
        <Image
          src="/assets/two-iphones.svg"
          alt="UpLink Checker app showing one link up and one link down"
          width={710}
          height={400}
          unoptimized
          preload
          className="hero-rise relative mx-auto block w-[min(900px,100vw)] min-[1367px]:max-[1600px]:w-[min(1100px,100vw)] lg:absolute lg:left-1/2 lg:top-[6px] lg:-translate-x-1/2"
        />

        {/* Floating stat cards */}
        <div className="hero-slide-left absolute left-0 -top-[12px] hidden w-56 md:block xl:-left-[5%] xl:w-72">
          <Image
            src="/assets/all-links-up.svg"
            alt="All links up, 2 of 2 online"
            width={322}
            height={185}
            unoptimized
            className="hero-float w-full drop-shadow-xl"
          />
        </div>
        <div className="hero-slide-right absolute right-[1%] top-[38px] hidden w-48 md:block md:right-[2%] xl:w-60">
          <Image
            src="/assets/response-time.svg"
            alt="341 ms average response time"
            width={291}
            height={243}
            unoptimized
            className="hero-float w-full drop-shadow-xl"
            style={{ animationDelay: "2.2s" }}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
