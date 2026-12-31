import Image from "next/image";

export default function StoreBadges({ href = "#contact" }: { href?: string }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <a
        href={href}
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
        href={href}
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
  );
}
