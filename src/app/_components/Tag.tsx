import Image from "next/image";
import Link from "next/link";
import FadeIn from "./motion/FadeIn";
import { trustedCompaniesCount } from "@/data/site-stats";

const brands = [
  {
    name: "Muse Gala",
    url: "https://musegala.com.au/",
    logo: "/image/musegala.svg",
  },
  {
    name: "Scuba Life",
    url: "https://www.scubalife.net/",
    logo: "/image/scubalife.avif",
  },
  {
    name: "Social Chamber",
    url: "https://www.thesocialchamber.com/",
    logo: "/image/thesocialchamber.avif",
  },
  {
    name: "SecondSight",
    url: "https://secondsight.tech/",
    logo: "/image/secondsigt.webp",
  },
  {
    name: "sktchLABS",
    url: "https://sktchlabs.com/",
    logo: "/image/sketchlabs.webp",
  },
  {
    name: "Instrufix",
    url: "https://instrufix.com/",
    logo: "/image/instrufix-1.webp",
  },
  {
    name: "Vivtex",
    url: "https://vivtex.com/",
    logo: "/image/vivtex.webp",
  },
  {
    name: "Bailun Bio",
    url: "https://bailunbio.cn/",
    logo: "/image/bailun.png",
  },
];

function LogoItem({
  logo,
  hidden = false,
}: {
  logo: (typeof brands)[number];
  hidden?: boolean;
}) {
  return (
    <li className="shrink-0">
      <a
        href={logo.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={hidden ? -1 : undefined}
        className="flex flex-col items-center justify-center gap-4 transition-transform duration-300 hover:scale-105"
      >
        <Image
          src={logo.logo}
          alt={hidden ? "" : `${logo.name} logo`}
          width={140}
          height={48}
          unoptimized={logo.logo.endsWith(".svg")}
          className="h-16 w-auto max-w-[180px] object-contain"
          loading="lazy"
          quality={60}
        />
        <span className="whitespace-nowrap text-xs font-semibold uppercase tracking-[0.14em] text-neutral-300">
          {logo.name}
        </span>
      </a>
    </li>
  );
}

export default function TrustedCompanies() {
  const headingLabel = trustedCompaniesCount
    ? `Trusted By ${trustedCompaniesCount} Companies`
    : "Trusted By Our Clients";

  return (
    <section
      id="trusted-companies"
      aria-label={headingLabel}
      className="w-full text-center"
    >
      <div className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 xl:mx-36">
        <div className="relative flex flex-col items-center border-x border-b border-neutral-800 bg-neutral-900/20 py-10">
          {/* Badge */}
          <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
            <FadeIn>
              <div className="flex items-center justify-center whitespace-nowrap rounded-full border border-neutral-800 bg-[#111111] px-6 py-3 text-center">
                <span className="text-sm font-medium uppercase tracking-[0.14em] text-white">
                  {headingLabel}
                </span>
              </div>
            </FadeIn>
          </div>

          {/* Marquee: rendered once visibly and once aria-hidden for seamless CSS loop */}
          <div className="logo-strip relative mt-4 flex h-36 items-center [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
            <div className="logo-track">
              <ul>
                {brands.map((brand) => (
                  <LogoItem key={brand.name} logo={brand} />
                ))}
              </ul>
              <ul aria-hidden="true">
                {brands.map((brand) => (
                  <LogoItem key={`${brand.name}-dup`} logo={brand} hidden />
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4 flex justify-center">
            <Link
              href="/case-studies"
              className="border border-neutral-800 bg-[#111111] px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] text-neutral-300 transition hover:border-lime-400 hover:text-lime-400"
            >
              Read Client Case Studies &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
