import custom520 from "@/assets/web/custom-520.webp";
import custom1040 from "@/assets/web/custom-1040.webp";
import live520 from "@/assets/web/live-520.webp";
import hero560 from "@/assets/web/hero-560.webp";
import hero929 from "@/assets/web/hero-929.webp";
import logos520 from "@/assets/web/logos-520.webp";
import books520 from "@/assets/web/books-520.webp";
import books1040 from "@/assets/web/books-1040.webp";
import { ComicButton } from "@/components/ComicButton";
import { PicturePanel } from "@/components/PicturePanel";
import { QuoteBubble } from "@/components/QuoteBubble";
import { delay, Reveal } from "@/components/Reveal";
import { Title } from "@/components/Title";
import { ContentProvider, useContent } from "@/components/ContentContext";
import { fetchContent } from "@/lib/content";
import { customFrom, dollars, type Prices } from "@/lib/estimate";
import { CATEGORIES, describePicture, fetchGallery, picturePath, sized, type QuoteType } from "@/lib/gallery";
import { pageMeta, quotePath, SITE } from "@/lib/site";
import type { Route } from "./+types/home";

const TITLE = "Speedydoodle Studios | Party caricatures by Mike Arnold";
const DESCRIPTION =
  "Here at Speedydoodle Studios, we draw fast, fun caricatures at weddings, birthdays, and company parties across South Jersey, Philadelphia, and Delaware. Get a quote in two minutes.";

// What a search engine reads to know that this is a local business.
const business = (prices: Prices) => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  url: SITE.url,
  image: `${SITE.url}/share/home.jpg`,
  description: DESCRIPTION,
  founder: { "@type": "Person", name: SITE.artist },
  priceRange: `From ${dollars(prices.liveHourlyRate)} an hour`,
  // The business goes to the customer, so it gives its region and no street address.
  address: { "@type": "PostalAddress", addressRegion: "NJ", addressCountry: "US" },
  areaServed: SITE.areas.map((name) => ({ "@type": "AdministrativeArea", name })),
  sameAs: [SITE.facebook, SITE.linkedin],
  makesOffer: [
    { "@type": "Offer", name: "Live caricatures at an event", price: prices.liveHourlyRate, priceCurrency: "USD", description: "For each hour, plus travel" },
    { "@type": "Offer", name: "Custom caricature from photos", price: customFrom(prices), priceCurrency: "USD", description: "Starting price" },
    { "@type": "Offer", name: "Logo design", price: prices.logoHourlyRate, priceCurrency: "USD", description: "For each hour" },
    { "@type": "Offer", name: "Illustration", price: prices.illustration, priceCurrency: "USD" },
  ],
});

export const meta: Route.MetaFunction = ({ loaderData }) => {
  return [
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/share/home.jpg",
      imageAlt: "A caricature of Mike Arnold at an easel, with the words: Caricatures for your party. We draw your guests on the spot.",
    }),
    ...(loaderData ? [{ "script:ld+json": business(loaderData.content.prices) }] : []),
  ];
};

// Read when the site is built: the first drawing of each kind of work, and the content
// that the artist can change. The page reads the content again in the browser.
export async function loader() {
  const [gallery, content] = await Promise.all([fetchGallery(), fetchContent()]);
  return { picks: CATEGORIES.map(({ key }) => gallery[key][0]).filter(Boolean), content };
}

// The kinds of work, as the panels of the second section. A panel shows no price: the home
// page shows the work, and the prices are on the quote form. A panel with a quote type links
// to its gallery and has a quote button; the children's books panel links to Mike's books
// site instead (docs/specs/childrens-books-panel.md).
interface WorkPanel {
  key: string;
  quote?: QuoteType;
  link: string;
  label: string;
  title: string;
  line: string;
  image: string;
  imageSet?: string;
  width: number;
  height: number;
  alt: string;
  tilt: number;
}

const work = (prices: Prices): WorkPanel[] => [
  {
    key: "live",
    quote: "live",
    label: "See our work: Live events",
    link: "/gallery/party",
    title: "Live events",
    line: `Mike comes to your event and draws your guests on the spot, about ${prices.facesPerHour} faces an hour.`,
    image: live520,
    width: 305,
    height: 455,
    alt: "A guest holds up the caricature Mike drew at a party",
    tilt: -1.5,
  },
  {
    key: "custom",
    quote: "custom",
    link: "/gallery/custom",
    label: "See our work: Custom caricatures",
    title: "Custom caricatures",
    line: "Send us a few photos, and we'll turn them into a one-of-a-kind gift.",
    image: custom520,
    imageSet: `${custom520} 520w, ${custom1040} 589w`,
    width: 589,
    height: 229,
    alt: "A custom caricature of a couple in sports jerseys",
    tilt: 1.2,
  },
  {
    key: "lni",
    quote: "lni",
    link: "/gallery/logos",
    label: "See our work: Logos and illustrations",
    title: "Logos and illustrations",
    line: "Got a brand, a book, or a product? We draw for those too.",
    image: logos520,
    width: 286,
    height: 209,
    alt: "A cartoon logo that Mike drew for a restaurant",
    tilt: -1,
  },
  {
    key: "books",
    link: SITE.books,
    label: "Children's books by Mike, on the books site (opens in a new tab)",
    title: "Children's books",
    line: "Mike writes and draws rhyming picture books for the bedtime shelf.",
    image: books520,
    imageSet: `${books520} 520w, ${books1040} 1040w`,
    width: 1040,
    height: 547,
    alt: "The covers of Mike's three children's books: Jumping Jack's Jitterbug Jamboree, In the Middle of the Night, and 13 Halloween Lane",
    tilt: 1.5,
  },
];

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <ContentProvider built={loaderData.content}>
      <HomePage picks={loaderData.picks} />
    </ContentProvider>
  );
}

function HomePage({ picks }: { picks: Route.ComponentProps["loaderData"]["picks"] }) {
  const { prices, yearsOfExperience, testimonials } = useContent();
  return (
    <main>
      {/* 1. Hero. It is on the first screen, so its entrance runs at page load.
          The wide layout has two columns: the words and the buttons, then the artwork.
          The artwork holds the logo, at its bottom.
          The phone layout (below 768 pixels) has one column, and the artwork is on the
          first screen: the artwork, then the band. There, the block of words
          gives its parts to the grid ("contents"), and each part has its place. The
          headline, the sentence, and the buttons do not show, and the band touches the next
          section, so that the start of that section is on the first screen too. */}
      <Reveal mode="load" dots className="overflow-hidden px-page pt-4 md:pt-[clamp(48px,8vw,96px)]">
        <div className="mx-auto grid max-w-content items-end gap-4 md:grid-cols-[1.05fr_1fr] md:gap-8">
          <div className="self-center max-md:contents md:pb-[clamp(48px,8vw,96px)]">
            <h1 aria-label={`Caricature artist in ${SITE.areas.join(", ")}. ${SITE.name}`} className="relative max-md:order-2 max-md:-mx-page">
              {/* In the phone layout, this line is the band: the service area in logo
                  yellow on the accent colour, from one edge of the screen to the other. */}
              <span
                className="kicker mb-2 block [--d:0ms] max-md:mb-0 max-md:bg-primary max-md:py-[6px] max-md:text-center max-md:text-[length:clamp(15px,5.6vw,30px)] max-md:tracking-[0.07em] max-md:whitespace-nowrap max-md:text-logo-yellow max-md:[--d:270ms]"
                data-m
              >
                <span className="max-md:sr-only">
                  Caricature artist <span aria-hidden="true">•</span>{" "}
                </span>
                {SITE.areas.join(" • ")}
              </span>
              <Title as="span" big text="Speedydoodle Studios" underline="Studios" className="block max-md:sr-only" style={delay(1)} />
            </h1>
            <p
              className="mt-[18px] max-w-[44ch] text-[clamp(16px,1.6vw,19px)] text-[#dcdcdc] max-md:hidden"
              data-m
              style={delay(3)}
            >
              Here at Speedydoodle Studios, we turn weddings, birthdays, and company parties into something your guests take home.
            </p>
            <div className="mt-7 flex flex-wrap gap-4 max-md:hidden">
              <ComicButton to={quotePath()} reveal style={delay(4)}>
                Get a quote
              </ComicButton>
              <ComicButton to="/gallery" ghost reveal style={delay(5)}>
                See our work
              </ComicButton>
            </div>
          </div>
          <img
            src={hero560}
            srcSet={`${hero560} 560w, ${hero929} 929w`}
            sizes="(max-width: 767px) 92vw, 560px"
            width={929}
            height={684}
            alt="A caricature of Mike Arnold at an easel, with drawings of party guests behind and the Speedydoodle Studios logo below"
            fetchPriority="high"
            className="hero-art block w-full max-w-[560px] justify-self-center max-md:order-1 md:justify-self-end"
            data-m
            style={delay(2)}
          />
        </div>
      </Reveal>

      {/* 2. What we offer. In the phone layout, the heading and each panel start on their own
          (data-part), and the space above the first picture is small, so that the picture
          starts on the first screen (docs/specs/phone-scroll-cue.md). */}
      <Reveal dots className="bg-card px-page py-[clamp(48px,8vw,96px)] max-md:pt-7">
        <div className="mx-auto max-w-content">
          <div className="text-center" data-part={80}>
            <p className="kicker" data-m>
              Take a look around
            </p>
            <Title text="What we offer" underline="offer" />
          </div>
          <div className="mt-6 grid gap-14 md:mt-[52px] md:grid-cols-2 md:gap-10">
            {work(prices).map((work) => {
              // A link outside the site opens in a new tab, as the footer's links do.
              const outside = work.link.startsWith("http");
              return (
                <article key={work.key} className="pic-group" data-part={20}>
                  {/* The picture is the link: to the gallery of this kind of work, or to the books site. */}
                  <PicturePanel
                    to={work.link}
                    newTab={outside}
                    label={work.label}
                    src={work.image}
                    srcSet={work.imageSet}
                    sizes="(max-width: 767px) 92vw, 540px"
                    alt={work.alt}
                    width={work.width}
                    height={work.height}
                    tilt={work.tilt}
                    shade
                    className="h-[230px]"
                  />
                  <h3 className="comic mt-[26px] text-[34px] leading-none" data-m>
                    {outside ? (
                      <a href={work.link} target="_blank" rel="noreferrer" className="hover:text-flame">
                        {work.title}
                      </a>
                    ) : (
                      work.title
                    )}
                  </h3>
                  <p className="mt-[10px] text-[#d6d6d6]" data-m>
                    {work.line}
                  </p>
                  {work.quote && (
                    <div className="mt-7">
                      <ComicButton to={quotePath(work.quote)} size="small" reveal>
                        Get a quote
                      </ComicButton>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* 3. The work. */}
      <Reveal dots className="px-page py-[clamp(48px,8vw,96px)]">
        <div className="mx-auto max-w-content">
          <div className="text-center">
            <p className="kicker" data-m>
              Every piece drawn by hand
            </p>
            <Title text="Our work" underline="work" />
          </div>
          <div className="mt-[52px] grid grid-cols-2 gap-[26px] md:grid-cols-4 md:gap-[34px]">
            {picks.map((picture, index) => (
              <PicturePanel
                key={picture.slug}
                to={picturePath(picture)}
                src={sized(picture.url, 520)}
                srcSet={`${sized(picture.url, 320)} 320w, ${sized(picture.url, 520)} 520w`}
                sizes="(max-width: 767px) 44vw, 250px"
                alt={describePicture(picture)}
                width={picture.width}
                height={picture.height}
                tilt={[-2, 1.5, -1, 2][index % 4]}
                className="aspect-[4/5]"
              />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <ComicButton to="/gallery" reveal>
              See the full gallery
            </ComicButton>
          </div>
        </div>
      </Reveal>

      {/* 4. Proof. */}
      <Reveal dots className="bg-card px-page py-[clamp(48px,8vw,96px)]">
        <div className="mx-auto grid max-w-content items-center gap-14 md:grid-cols-[0.8fr_1.6fr]">
          <div className="text-center">
            <p className="comic circled px-3 text-[clamp(96px,14vw,150px)] leading-none text-flame" data-m>
              {yearsOfExperience}
              <svg className="pen-circle" viewBox="0 0 100 70" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength={1} d="M52 6 C 22 4, 5 18, 6 36 C 7 56, 30 66, 56 64 C 82 62, 97 48, 94 30 C 91 12, 68 3, 40 9" />
              </svg>
            </p>
            <p className="comic mt-[10px] text-[30px]" data-m>
              Years of drawing faces
            </p>
          </div>
          {/* Each customer quote, in the order the artist gave them, one at a time. */}
          <QuoteBubble testimonials={testimonials} />
        </div>
      </Reveal>

      {/* 5. Close. */}
      <Reveal dots className="px-page py-[clamp(48px,8vw,96px)] text-center">
        <Title text="Let's draw your party" underline="party" />
        <p className="mx-auto mt-[18px] max-w-[44ch] text-[clamp(16px,1.6vw,19px)] text-[#dcdcdc]" data-m>
          Tell us the date and the place, and we'll get back to you within 24 hours.
        </p>
        <div className="mt-7 flex justify-center">
          <ComicButton to={quotePath()} reveal>
            Get a quote
          </ComicButton>
        </div>
      </Reveal>
    </main>
  );
}
