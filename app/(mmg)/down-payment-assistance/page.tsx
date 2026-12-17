import type { Metadata } from "next";
import Image from "next/image";
import HeroPanel from "@/components/mmg/HeroPanel";
import PageContact from "@/components/mmg/PageContact";
import PageFaq from "@/components/mmg/PageFaq";
import RelatedPages from "@/components/mmg/RelatedPages";

/*
 * Down Payment Assistance Program.
 *
 * Copy supplied by Michael (Dec 2026). Keep the program's investor and
 * program name OFF this page entirely: headings, URL, metadata, alt text,
 * file names and downloads. Call it "Down Payment Assistance Program".
 * The builder flyers' QR codes point here, so the URL must not change.
 *
 * Fairway Marketing Compliance has to confirm the 600 score, the
 * forgiveness/repayment terms, NC/SC availability, disclosures and the
 * $350,000 example before this page is promoted.
 */

const TITLE = "Down Payment Assistance in NC & SC";
const DESCRIPTION =
  "Need help buying a home? Learn how our down payment assistance options may help cover your down payment and closing costs. Serving North Carolina and South Carolina.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/down-payment-assistance" },
  openGraph: {
    title: `${TITLE} | Martin Mortgage Group`,
    description: DESCRIPTION,
    url: "/down-payment-assistance",
  },
};

const faqs = [
  {
    q: "Is this free money?",
    a: "Not always. Some assistance may be forgiven if you meet the program requirements. Other assistance must be repaid over time.",
  },
  {
    q: "Do I have to be a first-time homebuyer?",
    a: "No! First-time and repeat homebuyers may qualify.",
  },
  {
    q: "Are there income limits?",
    a: "No. There are no income limits for this program.",
  },
  {
    q: "Can I use the assistance for closing costs?",
    a: "Yes! The money can help cover your down payment, eligible closing costs, or both.",
  },
  {
    q: "What if my credit isn't perfect?",
    a: "You may qualify with a credit score as low as 600. Approval depends on your full financial picture and program requirements.",
  },
  {
    q: "Will I have two mortgage payments?",
    a: "It depends on the assistance option. With forgivable assistance, there are no monthly payments on the assistance loan. With repayable assistance, you'll have an additional monthly payment.",
  },
  {
    q: "Can I sell or refinance my home later?",
    a: "Yes. However, selling or refinancing may require you to repay any remaining assistance.",
  },
  {
    q: "Can I use this program to buy a new construction home?",
    a: "Absolutely! If you're purchasing a qualifying new construction home, this program may help cover your down payment and closing costs.",
  },
];

export default function Page() {
  return (
    <>
      <header className="hero page-hero" style={{ padding: "182px 0 80px" }}>
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow">Down Payment Assistance Program</div>
            <h1 style={{ fontSize: "clamp(36px,4.6vw,56px)" }}>
              Your dream home may be <em>closer than you think.</em>
            </h1>
            <p className="lead" style={{ maxWidth: "560px" }}>
              Need help with your down payment or closing costs? Buying a home
              can be exciting, but saving enough money to get started isn&apos;t
              always easy. The good news? You may qualify for a program that
              helps cover some of the upfront costs of buying a home.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary" href="#contact">
                Check My Eligibility
              </a>
              <a className="textlink" href="#how-much">
                How Much Help Could You Get? ↓
              </a>
            </div>
            <div className="fairway-badge">
              <span className="pb">Powered by</span>
              <Image
                priority
                src="/images/mmg/fairway-logo.png"
                width={420}
                height={156}
                alt="Fairway Home Mortgage"
              />
            </div>
          </div>
          <HeroPanel
            label="At a Glance"
            title="3.5% or 5% assistance toward your home purchase."
            items={[
              "You don't have to be a first-time homebuyer",
              "No income limits",
              "Credit scores as low as 600 may qualify",
              "Use it for your down payment, closing costs, or both",
              "Some assistance may never have to be paid back",
            ]}
            footText="Available to eligible homebuyers in North Carolina and South Carolina."
          />
        </div>
      </header>

      <section className="dpa-amounts" id="how-much">
        <div className="wrap">
          <div className="eyebrow on-dark">How Much Help Could You Get?</div>
          <h2>
            Let&apos;s say you&apos;re buying a $350,000 home that appraises for
            $350,000.
          </h2>
          <p className="dpa-sub">You could qualify for:</p>
          <div className="dpa-amount-grid">
            <div className="dpa-amount fade-up">
              <div className="pct">3.5% assistance</div>
              <div className="amt">$12,250</div>
            </div>
            <div className="dpa-amount fade-up">
              <div className="pct">5% assistance</div>
              <div className="amt">$17,500</div>
            </div>
          </div>
          <p className="dpa-sub">
            That&apos;s money that can help you purchase your home without
            needing to save as much upfront.
          </p>
          <p className="dpa-note">
            The assistance amount is based on the lower of the home&apos;s
            purchase price or appraised value. Example is for illustration only;
            your amount depends on your purchase price, appraisal and the option
            you choose.
          </p>
        </div>
      </section>

      <section className="values" style={{ paddingTop: "110px" }}>
        <div className="wrap">
          <div className="eyebrow">What Can You Use the Money For?</div>
          <h2 style={{ fontSize: "clamp(30px,4.2vw,48px)", marginBottom: "44px" }}>
            The assistance can help cover:
          </h2>
          <div className="dpa-use-grid">
            <div className="check-card fade-up">
              <h3>Your down payment</h3>
              <p>Money you put toward buying your home.</p>
            </div>
            <div className="check-card fade-up">
              <h3>Your closing costs</h3>
              <p>Expenses involved in completing your home purchase.</p>
            </div>
            <div className="check-card dark fade-up">
              <h3>Both</h3>
              <p>
                You can use the assistance toward your down payment and
                eligible closing costs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="values" id="options" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="eyebrow">Do You Have to Pay the Money Back?</div>
          <h2 style={{ fontSize: "clamp(30px,4.2vw,48px)", marginBottom: "16px" }}>
            There are two types of assistance available.
          </h2>
          <p className="dpa-intro">Pick the one that fits your situation.</p>
          <div className="check-grid">
            <div className="check-card fade-up">
              <h3>Option 1: Forgivable Assistance</h3>
              <div className="cc-for">Get 3.5% assistance that may be forgiven!</div>
              <ul>
                <li>No interest on the assistance.</li>
                <li>No monthly payments on the assistance.</li>
                <li>The possibility of having the assistance forgiven after three years.</li>
              </ul>
              <p className="dpa-fine">
                To qualify for forgiveness, you must follow the program&apos;s
                rules, including living in the home as your primary residence and
                keeping your mortgage in good standing. If you sell or refinance
                before the forgiveness period ends, you may have to repay the
                assistance.
              </p>
              <p className="dpa-fine">
                <strong>In simple terms:</strong> Follow the program rules for
                the required period, and you may never have to pay the
                assistance back!
              </p>
            </div>
            <div className="check-card dark fade-up">
              <h3>Option 2: Repayable Assistance</h3>
              <div className="cc-for">Get 3.5% or 5% assistance and pay it back over time.</div>
              <ul>
                <li>The assistance is provided through a second mortgage.</li>
                <li>You repay it over 10 years with monthly payments.</li>
                <li>There is no penalty for paying it off early.</li>
              </ul>
              <p className="dpa-fine">
                This option may be helpful if you need more money upfront and
                are comfortable making an additional monthly payment.
                We&apos;ll walk you through the rate and payment during your
                consultation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="story">
        <div className="wrap">
          <div className="eyebrow on-dark">Who Can Qualify?</div>
          <h2
            style={{
              fontSize: "clamp(30px,4.2vw,50px)",
              color: "#fff",
              maxWidth: "820px",
              marginBottom: "16px",
            }}
          >
            You might be surprised!
          </h2>
          <div className="dont-list">
            <div className="dont fade-up">
              <div className="x">Not just first-timers</div>
              <p>You don&apos;t have to be a first-time homebuyer.</p>
            </div>
            <div className="dont fade-up">
              <div className="x">No income limits</div>
              <p>There are no income limits.</p>
            </div>
            <div className="dont fade-up">
              <div className="x">Credit from 600</div>
              <p>Credit scores as low as 600 may qualify. Additional requirements apply.</p>
            </div>
            <div className="dont fade-up">
              <div className="x">NC &amp; SC</div>
              <p>Available to eligible homebuyers in North Carolina and South Carolina.</p>
            </div>
            <div className="dont fade-up">
              <div className="x">Primary residence</div>
              <p>You must live in the home. The program is for primary residences.</p>
            </div>
            <div className="dont fade-up">
              <div className="x">FHA mortgage</div>
              <p>You must qualify for an FHA mortgage.</p>
            </div>
          </div>
          <p style={{ color: "rgba(255,255,255,.75)", fontSize: "17px", marginTop: "32px" }}>
            At least one borrower must also complete an approved homebuyer
            education course.
          </p>
        </div>
      </section>

      <section style={{ padding: "110px 0", background: "var(--ivory)" }}>
        <div className="wrap">
          <div className="eyebrow">New Construction</div>
          <h2 style={{ fontSize: "clamp(30px,4.2vw,48px)", maxWidth: "860px", marginBottom: "36px" }}>
            Can you use this program to buy a new construction home?
          </h2>
          <div className="truth-box fade-up">
            <h3>Absolutely!</h3>
            <p>
              If you&apos;re purchasing a qualifying new construction home, this
              program may help cover your down payment and closing costs.
            </p>
            <p>
              That means you may be able to buy your new home sooner than you
              expected!
            </p>
          </div>
        </div>
      </section>

      <section className="michael">
        <div className="wrap">
          <div className="eyebrow">How Does the Process Work?</div>
          <h2 style={{ fontSize: "clamp(30px,4.2vw,48px)", maxWidth: "800px", marginBottom: "48px" }}>
            Five steps from &quot;could we?&quot; to your new keys.
          </h2>
          <div className="journey-grid" style={{ color: "var(--ink)" }}>
            {[
              ["Let's Talk", "We'll discuss your goals and see if the program might be a good fit."],
              ["Explore Your Options", "We'll review your qualifications and explain how much assistance may be available."],
              ["Find Your Home", "Work with your Realtor or builder to find a home you love."],
              ["Complete Your Mortgage", "We'll guide you through the mortgage process and explain your costs and payments."],
              ["Get Your Keys!", "Once your loan is approved and your closing is complete, it's time to enjoy your new home!"],
            ].map(([title, body], i) => (
              <div className="j-step fade-up" key={title}>
                <div className="num" style={{ color: "var(--forest)" }}>
                  STEP {i + 1}
                </div>
                <h3 style={{ color: "var(--ink)" }}>{title}</h3>
                <p style={{ color: "var(--slate)" }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageFaq
        white
        eyebrow="Frequently Asked Questions"
        title="Down payment assistance, answered."
        items={faqs}
      />

      <section className="final">
        <div className="wrap">
          <h2>Let&apos;s see if this program could work for you!</h2>
          <p>
            You don&apos;t need to figure everything out on your own. At Martin
            Mortgage Group, we believe buying a home should be exciting, not
            overwhelming. We&apos;ll help you understand your options, explain
            the numbers, and determine whether down payment assistance is a good
            fit for you.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <a className="btn btn-primary" href="#contact">
              Check My Eligibility
            </a>
          </div>
          <p className="small">
            Down payment assistance is provided as a second mortgage. Amounts,
            rates, repayment and forgiveness terms vary by option. FHA purchase
            loans on a primary residence only. All loans are subject to credit
            approval, underwriting, property eligibility and program
            requirements. Not all applicants will qualify. Programs, requirements
            and terms are subject to change. This is not an offer of credit or a
            commitment to lend.
          </p>
        </div>
      </section>

      <PageContact
        title="Ready to get started?"
        sub="Contact Michael Martin and the Martin Mortgage Group today! Let's find out how much assistance you may qualify for and what your monthly payment could look like."
        goal="Down payment assistance"
      />
      <RelatedPages
        hrefs={["/first-time-buyers", "/new-construction-renovation", "/calculators"]}
      />
    </>
  );
}
