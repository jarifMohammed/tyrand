import Image from "next/image";
import Link from "next/link";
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
        className="flex items-center gap-3.5 opacity-80 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
      >
        <Image
          src={logo.logo}
          alt={hidden ? "" : `${logo.name} logo`}
          width={120}
          height={40}
          unoptimized={logo.logo.endsWith(".svg")}
          className="h-9 w-auto max-w-[130px] object-contain"
          loading="lazy"
          quality={60}
        />
        <span className="whitespace-nowrap text-sm font-medium text-neutral-300">
          {logo.name}
        </span>
      </a>
    </li>
  );
}

export default function TrustedCompanies() {
  const headingLabel = trustedCompaniesCount
    ? `Trusted by ${trustedCompaniesCount} companies`
    : "Teams we've built for";

  return (
    <section
      id="trusted-companies"
      aria-label={headingLabel}
      className="border-b border-neutral-800/80 bg-[#0D0D0D]"
    >
      <div className="mx-auto max-w-[1760px] px-4 py-7 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-medium text-neutral-400">{headingLabel}</p>
          <Link
            href="/case-studies"
            className="text-sm font-medium text-lime-400 transition-colors hover:text-lime-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
          >
            Read all 8 case studies
          </Link>
        </div>

        {/* Marquee: rendered once visibly and once aria-hidden for seamless CSS loop */}
        <div className="logo-strip relative flex h-14 items-center [mask-image:_linear-gradient(to_right,transparent_0,_black_96px,_black_calc(100%-96px),transparent_100%)]">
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
      </div>
    </section>
  );
}
