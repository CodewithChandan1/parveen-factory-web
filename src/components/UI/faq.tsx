import React, { useState } from 'react';


const faqData = [
  {
    id: 1,
    question: 'How do I book a session with you?',
    answer: "Booking is simple! Start by filling out the contact form on my website with details about your desired session. I'll get back to you within 48 hours to schedule a brief consultation call. To secure your date, a signed contract and a 50% retainer are required.",
  },
  {
    id: 2,
    question: 'What should I wear for my photoshoot?',
    answer: 'I recommend wearing something that makes you feel comfortable and confident! It’s best to choose solid, complementary colors and avoid busy patterns or large logos. I also provide a detailed style guide after booking to help you prepare.',
  },
  {
    id: 3,
    question: 'How and when will I receive my photos?',
    answer: "You will receive a link to a private online gallery within 2-3 weeks after our session. From there, you can view your beautifully edited, high-resolution images, select your favorites, and download them directly.",
  },
  {
    id: 4,
    question: 'What is your policy on rescheduling or cancellations?',
    answer: "I understand that life happens! If you need to reschedule, please provide at least 48 hours' notice, and we can apply your retainer to a new date. The retainer is non-refundable for cancellations, as it reserves your exclusive time slot.",
  },
];


export default function Faq() {
  const [openAccordion, setOpenAccordion] = useState(1); 

  const handleAccordion = (accordionId:any) => {
    setOpenAccordion(openAccordion === accordionId ? null : accordionId);
  };

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-center items-center gap-x-16 gap-y-5 xl:gap-28 lg:flex-row lg:justify-between max-lg:max-w-2xl mx-auto max-w-full">
          <div className="w-full lg:w-1/2">
            <img
              src="https://pagedone.io/asset/uploads/1696230182.png"
              alt="FAQ tailwind section"
              className="w-full rounded-xl object-cover"
            />
          </div>
          <div className="w-full lg:w-1/2">
            <div className="lg:max-w-xl">
              <div className="mb-6 lg:mb-16">
                <h6 className="text-lg text-center font-medium text-indigo-600 mb-2 lg:text-left">
                  faqs
                </h6>
                <h2 className="text-4xl text-center font-bold text-gray-900 leading-[3.25rem] mb-5 lg:text-left">
                  Looking for answers?
                </h2>
              </div>
              <div className="accordion-group" data-accordion="default-accordion">
               
                {faqData.map((faq) => (
                  <div
                    key={faq.id} 
                    className={`accordion py-8 ${faq.id === 1 ? 'pt-0' : ''} ${faq.id !== faqData.length ? 'border-b border-solid border-gray-200' : ''}`}
                    id={`basic-heading-${faq.id}`}
                  >
                    <button
                      onClick={() => handleAccordion(faq.id)}
                      className="accordion-toggle group inline-flex items-center justify-between text-xl font-normal leading-8 text-gray-600 w-full transition duration-500 hover:text-indigo-600"
                      aria-controls={`basic-collapse-${faq.id}`}
                    >
                      <h5>{faq.question}</h5>
                      <svg
                        className={`text-gray-900 transition duration-500 group-hover:text-indigo-600 ${
                          openAccordion === faq.id ? 'rotate-180' : ''
                        }`}
                        width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M16.5 8.25L12.4142 12.3358C11.7475 13.0025 11.4142 13.3358 11 13.3358C10.5858 13.3358 10.2525 13.0025 9.58579 12.3358L5.5 8.25" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg>
                    </button>
                    <div
                      id={`basic-collapse-${faq.id}`}
                      className="accordion-content w-full px-0 overflow-hidden pr-4 transition-max-height duration-500 ease-in-out"
                      style={{ maxHeight: openAccordion === faq.id ? '200px' : '0px' }}
                      aria-labelledby={`basic-heading-${faq.id}`}
                    >
                      <p className="text-base text-gray-600 font-normal pt-4">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}