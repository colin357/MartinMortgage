import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ClosingsMap from "@/components/mmg/ClosingsMap";
import PageContact from "@/components/mmg/PageContact";
import PageFaq, { type FaqItem } from "@/components/mmg/PageFaq";
import RelatedPages from "@/components/mmg/RelatedPages";
import s from "./page.module.css";

const title = "Raleigh Mortgage Lender";
const description =
  "Martin Mortgage Group is a Raleigh, NC mortgage lender for first-time buyers, homeowners buying before they sell, and anyone who wants a team to guide them through it.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/raleigh-mortgage-lender" },
  openGraph: {
    title: `${title} | Martin Mortgage Group`,
    description,
    url: "/raleigh-mortgage-lender",
  },
};

/** Closings by town, January 2018 through December 23, 2026 (Jungo). */
const towns: [string, number][] = [
  ["Raleigh", 489], ["Durham", 157], ["Cary", 99], ["Wake Forest", 97],
  ["Apex", 67], ["Fuquay-Varina", 59], ["Clayton", 56], ["Holly Springs", 35],
  ["Garner", 34], ["Wendell", 21], ["Chapel Hill", 18],
];

const faqs: FaqItem[] = [
  {
    q: "Who is the best mortgage lender in Raleigh, NC?",
    a: "It depends on what you need. Martin Mortgage Group is a strong fit for first-time buyers, homeowners buying before they sell, and people who want close guidance. We have a 5.0 rating across 431 Google reviews as of December 23, 2026. Compare Loan Estimates from more than one lender before you choose.",
  },
  {
    q: "Can I buy a house in Raleigh before I sell mine?",
    a: "Often, yes. Options can include a bridge loan, a home equity line, or qualifying for both homes. The right one depends on your equity, income, cash and timing. We'll map out each option with you.",
  },
  {
    q: "Do I need 20% down to buy a home in Raleigh?",
    a: "No. Many loan programs allow less than 20% down, and down payment assistance may be available if you qualify. A lower down payment can mean mortgage insurance and a higher monthly payment, so we'll show you both sides.",
  },
  {
    q: "Is Martin Mortgage Group a bank or a broker?",
    a: "Neither. We're a branch team of Fairway Home Mortgage, a mortgage lender. Michael Martin is the Branch Manager, NMLS #131445.",
  },
  {
    q: "What areas do you serve?",
    a: "We're based in Raleigh and work with buyers in Durham, Cary, Wake Forest, Apex, Fuquay-Varina, Clayton, Holly Springs, Garner, Chapel Hill and beyond. We're licensed in North Carolina, South Carolina and Virginia.",
  },
  {
    q: "What loans do you offer?",
    a: "Conventional, FHA, VA, USDA and jumbo loans, plus bridge loans, down payment assistance and options for self-employed buyers and investors.",
  },
];

export default function Page() {
  return (
    <>
      <header className="hero page-hero">
        <div className="wrap hero-grid">
          <div>
            <h1 style={{ fontSize: "clamp(38px,5vw,62px)" }}>
              A Raleigh mortgage lender that walks you through every step
            </h1>
            <p className="lead">
              Martin Mortgage Group helps people across the Triangle buy a first
              home, buy the next one before selling, and get to closing without
              wondering what&apos;s going on. You get a real plan, plain English,
              and a team that calls you before you have to call us.
            </p>
            <div className="hero-ctas">
              <Link className="btn btn-primary" href="#contact">Start a Conversation</Link>
              <a className="textlink" href="#map">See Where We&apos;ve Closed</a>
            </div>
            <div className={s.proof}>
              <div><b>5.0</b><span>431 Google reviews*</span></div>
              <div><b>4.92</b><span>1,325 reviews on Experience.com*</span></div>
              <div><b>1,456</b><span>closings since 2018</span></div>
            </div>
          </div>
          <div className="hero-photo">
            <div className="photo-frame">
              <Image priority src="/images/mmg/michael-ftb-hero.jpg" width={900} height={1347} alt="Michael Martin, Branch Manager and Senior Loan Officer in Raleigh, NC" sizes="(max-width: 900px) 100vw, 45vw" />
            </div>
          </div>
        </div>
      </header>

      <ClosingsMap />

      <section>
        <div className="wrap">
          <h2 className={s.h2}>Who we&apos;re the best fit for</h2>
          <div className={s.fit}>
            <h3>You want to buy before you sell</h3>
            <div>
              <p>You found the next house, but your down payment is sitting in the current one. A bridge loan can let you use that equity to buy first, make an offer without a home-sale contingency, and move once.</p>
              <p>It isn&apos;t right for everyone. It&apos;s a short-term loan with interest and closing costs, and you&apos;ll own two homes for a while. We&apos;ll put the real numbers next to your other options so you can decide.</p>
              <blockquote>&ldquo;&hellip;helped me pull off a simultaneous close of buying and selling the same day.&rdquo;<cite>Roxanne H., Google review</cite></blockquote>
              <Link className="textlink" href="/move-up-buyers">Buying Before You Sell</Link>
            </div>
          </div>
          <div className={s.fit}>
            <h3>You&apos;re buying your first home</h3>
            <div>
              <p>You don&apos;t need to know the lingo or have it all figured out. We start with what you want your life and your monthly payment to look like, then work backward to a price range, a cash number and a plan.</p>
              <p>Not ready yet? Good to know now. We&apos;ll tell you what to work on and stay in touch until you are.</p>
              <blockquote>&ldquo;The entire process was smooth, transparent, and stress-free from start to finish.&rdquo;<cite>Christian Holcomb, first-time buyer, Google review</cite></blockquote>
              <Link className="textlink" href="/first-time-buyers">First-Time Buyer Answers</Link>
            </div>
          </div>
          <div className={s.fit}>
            <h3>You want someone to handle it with you</h3>
            <div>
              <p>Some people want a login and a rate. Others want a person who explains what&apos;s next, catches the small stuff and picks up the phone. We&apos;re built for the second group.</p>
              <p>Communication comes up again and again in our reviews, and clients often mention Michael, Nicole and Jodie by name.</p>
              <blockquote>&ldquo;&hellip;this has been the easiest house closing I have ever gone through.&rdquo;<cite>Tyler Hollett, Google review</cite></blockquote>
            </div>
          </div>
          <div className={s.fit}>
            <h3>When we may not be your lender</h3>
            <div>
              <p>If you&apos;d rather click through an application at midnight and never talk to anyone, an online lender may suit you better. We&apos;d rather tell you that up front.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={s.towns}>
        <div className={`wrap ${s.two}`}>
          <div>
            <h2 className={s.h2}>Local to Raleigh, and to the towns around it</h2>
            <p>Raleigh is home, with 489 closings on the map. We also lend throughout NC, SC and VA.</p>
            <p>Knowing the area matters when you&apos;re comparing a new build in Fuquay-Varina with a resale in North Raleigh, or working with a local agent on a tight timeline.</p>
          </div>
          <ul className={s.bars} aria-label="Closings by town since 2018">
            {towns.map(([town, n]) => (
              <li key={town}>
                <span>{town}</span>
                <div><i style={{ width: `${(n / towns[0][1]) * 86}%` }} />{n}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={s.ask}>
        <div className="wrap">
          <h2 className={s.h2}>Four questions to ask any Raleigh lender</h2>
          <ol>
            <li><h3>Who will I talk to after I apply?</h3><p>Get names. With us, Michael builds the strategy with you, Nicole Blakeman is the Team Captain, and Jodie Stueve works your file through to closing.</p></li>
            <li><h3>What are my total costs, not just my rate?</h3><p>Ask each lender for a Loan Estimate for the same loan on the same day. That&apos;s the fair way to compare us with anyone.</p></li>
            <li><h3>How often will I hear from you?</h3><p>Our standard is simple. You should hear from us before you have to ask.</p></li>
            <li><h3>What else could I do?</h3><p>There&apos;s rarely one way to set up a mortgage. You should see the options and the tradeoffs, including waiting.</p></li>
          </ol>
        </div>
      </section>

      <PageFaq title="Straight answers." items={faqs} />
      <PageContact title="Tell us what you're trying to do." sub="No pressure and no obligation. If now isn't the right time, we'll say so." />
      <RelatedPages hrefs={["/first-time-buyers", "/move-up-buyers", "/relocation"]} />
      <div className="wrap" style={{ paddingBottom: 40 }}>
        <p style={{ fontSize: 13, color: "var(--slate)" }}>*Ratings as of December 23, 2026. The Experience.com rating combines reviews from Experience.com, Google, Zillow and Facebook.</p>
      </div>
    </>
  );
}
