import Image from "next/image";
import Link from "next/link";
import { CONTACT, buyPages } from "@/lib/mmg-nav";

export default function MmgFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <div className="foot-logo">
              <Image
                src="/images/mmg/mmg-logo.png"
                alt="Martin Mortgage Group"
                width={480}
                height={173}
              />
            </div>
            <div className="fairway-badge">
              <span className="pb">Powered by</span>
              <Image
                src="/images/mmg/fairway-logo.png"
                alt="Fairway Home Mortgage"
                width={420}
                height={156}
              />
            </div>
            <p>
              Michael Martin · {CONTACT.nmls}. Helping homebuyers and homeowners
              across NC, SC &amp; VA make confident, well-planned mortgage
              decisions. Rooted in Raleigh, serving clients since{" "}
              {CONTACT.yearStarted}.
            </p>
            <p className="foot-awards">
              <strong>Recognition:</strong> {CONTACT.awards.join(" · ")}
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              <li>
                <Link href="/raleigh-mortgage-lender">Raleigh Mortgage Lender</Link>
              </li>
              <li>
                <Link href="/mmg-way">The MMG Way</Link>
              </li>
              <li>
                <Link href="/homeowners">Homeowners</Link>
              </li>
              <li>
                <Link href="/calculators">Calculators</Link>
              </li>
              <li>
                <Link href="/financial-literacy">Learning Center</Link>
              </li>
              <li>
                <Link href="/meet-michael">Meet Michael</Link>
              </li>
              <li>
                <Link href="/#reviews">Reviews</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Buy a Home</h4>
            <ul>
              {buyPages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href as never}>{page.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Get in Touch</h4>
            <ul>
              <li>
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
              <li>
                <a href={CONTACT.webHref}>{CONTACT.web}</a>
              </li>
              <li>
                <a href={CONTACT.mapHref} target="_blank" rel="noopener">
                  {CONTACT.address.street}
                  <br />
                  {CONTACT.address.city}, {CONTACT.address.state}{" "}
                  {CONTACT.address.zip}
                </a>
              </li>
              <li className="foot-hours">
                {CONTACT.hours.days}
                <br />
                {CONTACT.hours.time}
                <br />
                {CONTACT.hours.closed}
              </li>
              <li>
                <a href={CONTACT.facebook} target="_blank" rel="noopener">
                  Facebook
                </a>
              </li>
              <li>
                <Link href="/#contact">Start a Conversation</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="foot-legal">
          <span className="eho-logo">
            <Image
              src="/images/mmg/equal-housing.png"
              alt="Equal Housing Opportunity"
              width={188}
              height={199}
            />
          </span>
          Michael Martin, Branch Manager | Senior Loan Officer, {CONTACT.nmls} ·
          Martin Mortgage Group · Fairway Home Mortgage
          <br />
          <br />
          {/* Fairway Marketing Compliance Guide 2026, word for word: the
              government-loans disclaimer (this site covers FHA, VA, USDA and
              down payment assistance), the Virginia line with its required
              live link, and the pre-approval trigger line. Do not reword.
              Check for a new guide each January; the year changes with it. */}
          Copyright©2026 Fairway Independent Mortgage Corporation doing business
          as Fairway Home Mortgage. NMLS#2289. 4750 S. Biltmore Lane, Madison,
          WI 53718, 1-866-912-4800. All rights reserved. Fairway is not
          affiliated with any government agencies. This is not an offer to enter
          into an agreement. Not all customers will qualify. Information, rates
          and programs are subject to change without notice. All products are
          subject to credit and property approval. Other restrictions and
          limitations may apply. Equal Housing Opportunity. Fairway Independent
          Mortgage Corporation NMLS ID #2289 (
          <a
            href="http://nmlsconsumeraccess.org/EntityDetails.aspx/company/2289"
            target="_blank"
            rel="noopener"
          >
            www.nmlsconsumeraccess.org
          </a>
          ).
          <br />
          <br />
          *Pre-approval is based on a preliminary review of credit information
          provided to Fairway Independent Mortgage Corporation, which has not
          been reviewed by underwriting. If you have submitted verifying
          documentation, you have done so voluntarily. Final loan approval is
          subject to a full underwriting review of support documentation
          including, but not limited to, applicants&apos; creditworthiness,
          assets, income information, and a satisfactory appraisal.
          <br />
          <br />
          {/* Links required by Fairway's Website Compliance Guidelines. */}
          Licensed in{" "}
          <a href="https://www.fairway.com/legal/legal-disclosures" target="_blank" rel="noopener">
            NC, SC, VA
          </a>{" "}
          ·{" "}
          <a href="https://www.fairway.com/legal/privacy-policy" target="_blank" rel="noopener">
            Privacy Policy
          </a>{" "}
          ·{" "}
          <a href="https://www.fairway.com/legal/terms-of-use" target="_blank" rel="noopener">
            Terms of Use
          </a>{" "}
          ·{" "}
          <a href="https://www.fairway.com/legal/legal-disclosures" target="_blank" rel="noopener">
            Legal Disclosures
          </a>{" "}
          ·{" "}
          <a href="http://nmlsconsumeraccess.org/EntityDetails.aspx/company/2289" target="_blank" rel="noopener">
            NMLS Consumer Access
          </a>
          <br />
          Complaints may be directed to{" "}
          <a href="tel:8776990353">(877) 699-0353</a> or{" "}
          <a href="mailto:customerservice@fairwaymc.com">
            customerservice@fairwaymc.com
          </a>
          <br />
          <br />© {new Date().getFullYear()} Martin Mortgage Group. All rights
          reserved. · Designed by{" "}
          <a href="https://ownitsocial.com" target="_blank" rel="noopener">
            Own It Social
          </a>
        </div>
      </div>
    </footer>
  );
}
