import type { Metadata } from "next";
import RegistrationForm from "@/components/RegistrationForm";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "Appraiser Panel | Wed Jan 13, 10:00–11:30 AM at RRAR | Register",
  description:
    "Register for the in-person Appraiser Panel at RRAR — Wednesday, January 13, 10:00–11:30 AM. Stacey Anfindsen and Tim McNamara take your questions on the new appraisal process.",
  keywords: [
    "appraiser panel Raleigh",
    "RRAR appraiser panel",
    "new appraisal process",
    "Stacey Anfindsen",
    "Tim McNamara appraiser",
    "Raleigh realtor event",
    "Triangle real estate appraisal",
  ],
};

const panelists = [
  {
    name: "Stacey Anfindsen",
    initials: "SA",
    bio: "Has appraised homes across the Triangle for decades and publishes the TARR market report.",
  },
  {
    name: "Tim McNamara",
    initials: "TM",
    bio: "Heads McNamara & Company, a Raleigh firm providing appraisals, measurement and photography since 1995.",
  },
];

const details = [
  { label: "Date", value: "Wednesday, January 13" },
  { label: "Time", value: "10:00 – 11:30 AM" },
  { label: "Where", value: "RRAR · In person" },
  { label: "Format", value: "Interactive Q&A panel" },
];

const takeaways = [
  {
    title: "The New Appraisal Process",
    description:
      "Get clarity on what's changed in the appraisal process, straight from the people doing the appraisals.",
  },
  {
    title: "Ask the Experts Directly",
    description:
      "This is an interactive panel — bring the questions you've been fielding from buyers and sellers and get real answers.",
  },
  {
    title: "Local Market Insight",
    description:
      "Hear from appraisers who work the Triangle every day, including the author of the TARR market report.",
  },
  {
    title: "Fewer Surprises at Closing",
    description:
      "Understand how appraisers see a property so you can set better expectations with your clients before the report comes back.",
  },
];

const faqItems = [
  {
    question: "Where is the Appraiser Panel?",
    answer:
      "In person at RRAR (Raleigh Regional Association of REALTORS®). After you register, we'll send you a confirmation with the location details and a reminder before the event.",
  },
  {
    question: "Who is on the panel?",
    answer:
      "Stacey Anfindsen, who has appraised homes across the Triangle for decades and publishes the TARR market report, and Tim McNamara, who heads McNamara & Company, a Raleigh firm providing appraisals, measurement and photography since 1995.",
  },
  {
    question: "Can I submit a question ahead of time?",
    answer:
      "Yes. There's an optional field on the registration form — send in your question and we'll work to get it in front of the panel.",
  },
  {
    question: "What if I register and can't make it?",
    answer:
      "No problem — just let us know. You can call or text Michael at (919) 612-9978 and we'll make your seat available to someone else.",
  },
];

export default function AppraiserPanelPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent-400 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
        </div>
        <div className="relative container-max px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-400/20 rounded-full mb-6">
                <span className="text-accent-200 text-sm font-medium uppercase tracking-widest">
                  In Person · Wed Jan 13 · RRAR
                </span>
              </span>
              <h1 className="font-sans text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
                Appraiser <span className="text-accent-300">Panel</span>
              </h1>
              <p className="text-navy-100 text-lg leading-relaxed mb-8">
                Top appraisers in our community take your questions in this
                interactive panel. Get clarity on the new appraisal process
                straight from the experts.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {details.map((d) => (
                  <div key={d.label} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-accent-300 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <div className="text-navy-200 text-xs uppercase tracking-wide">{d.label}</div>
                      <div className="text-white font-medium text-sm mt-0.5">{d.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div id="register" className="scroll-mt-28">
              <RegistrationForm
                eventName="Appraiser Panel — Jan 13 Registration"
                subtitle="Seats are limited. Takes about 30 seconds."
                submitLabel="Register"
                confirmation="We'll send you a confirmation with the location details and a reminder before the panel. See you Wednesday, January 13 at 10:00 AM."
              />
            </div>
          </div>
        </div>
      </section>

      {/* The panel */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-14">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">
              Your Panel
            </span>
            <h2 className="font-sans text-3xl md:text-4xl font-black text-gray-900 mt-2 mb-4">
              Meet the Appraisers
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Two of the Triangle&apos;s most experienced appraisers, answering
              your questions live.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {panelists.map((p) => (
              <div
                key={p.name}
                className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 text-center"
              >
                <div className="w-20 h-20 rounded-full mx-auto mb-4 bg-navy-800 text-white flex items-center justify-center text-2xl font-black ring-4 ring-accent-100">
                  {p.initials}
                </div>
                <div className="font-bold text-gray-900 text-lg">{p.name}</div>
                <div className="text-accent-500 text-xs font-semibold uppercase tracking-wider mt-1">
                  Panelist
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mt-3">{p.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you'll walk away with */}
      <section className="section-padding bg-gray-50">
        <div className="container-max max-w-4xl">
          <div className="text-center mb-14">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">
              Why Attend
            </span>
            <h2 className="font-sans text-3xl md:text-4xl font-black text-gray-900 mt-2 mb-4">
              What You&apos;ll Walk Away With
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {takeaways.map((t) => (
              <div
                key={t.title}
                className="bg-white rounded-xl border border-gray-200 shadow-sm p-6"
              >
                <div className="w-10 h-10 bg-accent-50 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="font-bold text-gray-900 mb-2">{t.title}</div>
                <p className="text-gray-600 text-sm leading-relaxed">{t.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-navy-800 py-16">
        <div className="container-max px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-sans text-2xl md:text-3xl font-black text-white mb-4">
            Wednesday, January 13 · 10:00 – 11:30 AM · RRAR
          </h2>
          <p className="text-navy-100 mb-8 max-w-xl mx-auto">
            Seats are limited. Register now and we&apos;ll send you the location
            details plus a reminder before the panel.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#register" className="btn-primary text-sm px-8 py-3">
              Save My Seat
            </a>
            <a
              href="tel:9196129978"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full border-2 border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              Questions? Call (919) 612-9978
            </a>
          </div>
        </div>
      </section>

      <FAQ
        items={faqItems}
        title="Panel FAQ"
        subtitle="Everything you need to know before Wednesday, January 13"
      />
    </>
  );
}
