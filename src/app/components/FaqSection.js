"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    question:
      "1. Who is the best divorce lawyer in Bangalore for divorce and matrimonial matters?",
    paragraphs: [
      "Choosing the right divorce lawyer in Bangalore depends on your legal needs, the nature of your matrimonial dispute, and the guidance you require throughout the process. Arvind Law Chamber can be approached for legal guidance regarding divorce, matrimonial disputes, maintenance, child custody, and related family law matters. Before choosing a lawyer, it is important to discuss your case, understand the legal options available, and clarify the procedure involved.",
    ],
  },
  {
    question: "2. How can I find a family lawyer in Bangalore?",
    paragraphs: [
      "To find a family lawyer in Bangalore, look for an advocate who handles matrimonial disputes, divorce proceedings, child custody, maintenance, and other family law matters. Checking the lawyer's experience, consultation process, and areas of practice can help you make an informed decision. Arvind Law Chamber can be contacted for legal guidance on family law matters and understanding the options available based on your circumstances.",
    ],
  },
  {
    question:
      "3. How can a mutual divorce lawyer in Jayanagar help with the divorce process?",
    paragraphs: [
      "A mutual divorce lawyer in Jayanagar can help both spouses understand the legal requirements, prepare the divorce petition, and organise the necessary documents for filing. At Arvind Law Chamber, individuals seeking mutual consent divorce can enquire about the legal process, settlement terms, maintenance arrangements, child custody matters, and court procedures. Proper legal guidance can help both parties understand their responsibilities and the steps involved in obtaining a mutual consent divorce.",
    ],
  },
  {
    question: "4. Where can I consult a cheque bounce lawyer in Bangalore?",
    paragraphs: [
      "If a cheque has been dishonoured or you have received a cheque bounce notice, consulting a cheque bounce lawyer in Bangalore can help you understand your legal rights and remedies. Arvind Law Chamber can be approached for guidance regarding cheque bounce matters, documentation, legal notices, and proceedings under the applicable provisions of the Negotiable Instruments Act. It is important to seek legal advice promptly because cheque bounce cases involve specific statutory timelines.",
    ],
  },
  {
    question: "5. What does a property registration lawyer do in Bangalore?",
    paragraphs: [
      "A property registration lawyer helps individuals with legal documentation and formalities involved in buying, selling, transferring, or registering property. This may include reviewing sale agreements, verifying ownership documents, examining property records, drafting legal documents, and assisting with registration procedures. If you need guidance regarding property transactions in Bangalore, Arvind Law Chamber can be contacted to discuss your documentation and legal requirements.",
    ],
  },
  {
    question: "6. Where should I consult a divorce advocate in Bangalore?",
    paragraphs: [
      "If you are dealing with separation, divorce, maintenance, child custody, or matrimonial disputes, consulting a divorce advocate in Bangalore can help you understand your legal options. Arvind Law Chamber provides an avenue for individuals to seek legal guidance regarding divorce-related matters, understand the applicable legal procedures, and prepare for the next steps. Discussing your circumstances with a lawyer can help you make informed decisions about your case.",
    ],
  },
  {
    question:
      "7. How can a cyber lawyer in Bangalore help with online fraud or cybercrime?",
    paragraphs: [
      "A cyber lawyer in Bangalore can help individuals understand the legal steps to take in cases involving online fraud, cyberstalking, identity theft, online harassment, unauthorised financial transactions, and other cybercrime-related issues. Arvind Law Chamber can be approached for legal guidance on cybercrime matters, preserving digital evidence, reporting incidents, and understanding possible legal remedies. Acting promptly can be particularly important in cases involving financial fraud or compromised digital accounts.",
    ],
  },
  {
    question:
      "8. How can I book a legal consultation with Arvind Law Chamber in Jayanagar?",
    paragraphs: [
      "To book a legal consultation with Arvind Law Chamber in Jayanagar, you can contact the law office directly and explain the legal issue you need assistance with. Whether you are looking for help with divorce, matrimonial disputes, property registration, cheque bounce cases, or cybercrime, sharing the relevant details and documents beforehand can help make the consultation more productive. You can enquire about appointment availability, consultation fees, and the documents required for your matter.",
    ],
  },
  {
    question: "9. How to file divorce in Bangalore?",
    paragraphs: [
      "To file for divorce in Bangalore, the concerned spouse or both spouses, depending on the type of divorce, must prepare and submit a divorce petition before the competent court. The process generally involves preparing the petition, submitting supporting documents, attending court proceedings, and fulfilling the applicable legal requirements.",
      "For a mutual consent divorce, both spouses agree to end their marriage and settle relevant issues. For a contested divorce, one spouse may file a petition on legally recognised grounds even if the other spouse does not agree. Arvind Law Chamber can be approached for guidance regarding the divorce filing procedure, documentation, and applicable legal process in Bangalore.",
    ],
  },
  {
    question:
      "10. What documents are required for mutual consent divorce in Bangalore?",
    paragraphs: [
      "The documents required for a mutual consent divorce in Bangalore may depend on the circumstances of the marriage and the court's requirements. Commonly required documents include:",
    ],
    bullets: [
      "Marriage certificate, if available",
      "Identity proof and address proof of both spouses",
      "Marriage photographs, where relevant",
      "Details regarding the marriage and period of separation",
      "Details of children, if applicable",
      "Settlement terms relating to maintenance, property, and child custody, where applicable",
      "Other documents required for preparing and filing the petition",
    ],
    closingParagraph:
      "Arvind Law Chamber can guide couples regarding the documents needed for a mutual consent divorce and assist in understanding the petition preparation and filing procedure.",
  },
  {
    question: "11. How long does a mutual consent divorce take in Bangalore?",
    paragraphs: [
      "A mutual consent divorce in Bangalore may generally take around six months or longer, depending on the applicable legal provisions, court procedure, and circumstances of the case. In certain cases, the court may waive the statutory waiting period, subject to the applicable legal requirements and judicial discretion.",
      "The timeline may also depend on the completeness of the documents, settlement terms, and court availability. Individuals seeking a mutual divorce lawyer in Jayanagar can consult Arvind Law Chamber to understand the expected timeline and procedural requirements for their case.",
    ],
  },
  {
    question: "12. Can I file for divorce if my spouse does not agree?",
    paragraphs: [
      "Yes, you may be able to file for divorce even if your spouse does not agree to end the marriage. In such circumstances, a contested divorce may be filed on legally recognised grounds under the applicable matrimonial law. The court examines the facts, evidence, legal grounds, and submissions made by both parties before deciding the case.",
      "Arvind Law Chamber can provide legal guidance regarding contested divorce proceedings, the grounds available under applicable law, and the steps involved in pursuing a divorce when one spouse does not agree.",
    ],
  },
  {
    question: "13. How is child custody decided in divorce cases in India?",
    paragraphs: [
      "In divorce cases in India, child custody decisions are primarily based on the welfare and best interests of the child. Courts may consider the child's age, education, emotional needs, safety, living arrangements, and the ability of each parent to provide appropriate care.",
      "Depending on the circumstances, the court may grant physical custody, joint custody arrangements, visitation rights, or other arrangements that support the child's welfare. Arvind Law Chamber can be approached for legal guidance regarding child custody, parental rights, visitation arrangements, and custody proceedings during divorce.",
    ],
  },
  {
    question: "14. Can I claim maintenance during or after divorce in India?",
    paragraphs: [
      "Yes, a spouse may be eligible to claim maintenance during matrimonial proceedings or after divorce, depending on the applicable law and the circumstances of the case. The court may consider factors such as the income and financial resources of both spouses, their needs, responsibilities, and other relevant circumstances while determining maintenance.",
      "If you need guidance regarding maintenance or financial support during divorce proceedings, Arvind Law Chamber can help you understand the applicable legal provisions, documentation requirements, and the process for making or responding to a maintenance claim.",
    ],
  },
  {
    question:
      "15. What should I do if my spouse is not cooperating in divorce proceedings?",
    paragraphs: [
      "If your spouse is not cooperating in divorce proceedings, you should understand your legal options and the appropriate procedure for moving forward. If mutual consent divorce is not possible because one spouse refuses to participate or agree, you may be able to pursue a contested divorce, provided legally recognised grounds are available.",
      "Arvind Law Chamber can be approached for guidance regarding contested divorce proceedings, court procedures, preparation of documents, and the legal options available when a spouse is not cooperating with the divorce process.",
    ],
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  function toggleItem(index) {
    setOpenIndex((prev) => (prev === index ? null : index));
  }

  return (
    <section
      id="faq"
      className="py-section-gap bg-surface-container-low border-t border-outline-variant/20 overflow-x-hidden"
    >
      <div className="px-gutter max-w-container-max mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-label-caps text-label-caps text-tertiary-dark uppercase mb-2 tracking-widest">
            Common Questions
          </h2>
          <h3 className="font-headline-md text-headline-md text-primary">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={item.question}
                className="bg-surface rounded-xl border border-outline-variant/20 shadow-sm overflow-hidden transition-colors hover:border-tertiary-fixed-dim/50"
              >
                <h4 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-tertiary-fixed-dim"
                  >
                    <span className="font-headline-sm text-base md:text-lg text-primary leading-snug min-w-0 flex-1 break-words">
                      {item.question}
                    </span>
                    <span
                      className={`material-symbols-outlined text-tertiary-dark shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                </h4>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-6 pb-6 pt-1 border-t border-outline-variant/10 text-on-surface-variant font-body-md text-sm md:text-base leading-relaxed space-y-4"
                  >
                    {item.paragraphs.map((text, pIdx) => (
                      <p key={pIdx} className="m-0">
                        {text}
                      </p>
                    ))}
                    {item.bullets && (
                      <ul className="list-disc pl-6 space-y-2 my-3">
                        {item.bullets.map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                    {item.closingParagraph && (
                      <p className="m-0">{item.closingParagraph}</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
