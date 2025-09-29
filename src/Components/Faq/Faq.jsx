import { useState } from 'react';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
  {
    question: "Do plumbers deal with heating?",
    answer:
      "Some of our local plumbers are also gas registered and experienced working on heating systems, bathrooms, and kitchens."
  },
  {
    question: "Do you charge a call out fee?",
    answer:
      "No, we do not charge a call out fee. Any charges will be communicated upfront if applicable."
  },
  {
    question: "How quickly can your company send out an engineer?",
    answer:
      "We aim to send an engineer within 24 hours, depending on your location and availability."
  },
  {
    question: "What should I do if I get a water leak?",
    answer:
      "Immediately turn off the main water supply to prevent further damage and contact our emergency service for assistance."
  }
];


  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className=" bg-white p-10 lg:px-40 lg:py-32">
      <div className="mx-auto ">
        <div>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl text-center font-bold text-indigo mb-8 lg:mb-20">
            Frequently asked questions
          </h2>
          
          <div className="space-y-4 ">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 last:border-b-0">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between py-5 text-left cursor-pointer"
                >
                  <span className="text-base sm:text-xl lg:text-[28px] font-semibold text-indigo pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-tealGray flex-shrink-0 transition-transform duration-200 cursor-pointer ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openIndex === index && faq.answer && (
                  <div className="pb-5 text-sm lg:text-lg text-Charcoal">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}