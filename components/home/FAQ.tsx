import { Minus, Plus } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    id: "item-1",
    question: "How does the free trial work?",
    answer:
      "Start with full access for 14 days. No credit card is required to begin, and you can invite your team to explore workflows before you choose a paid plan.",
  },
  {
    id: "item-2",
    question: "How is it different from traditional software?",
    answer:
      "With digital SaaS task automation, Services set up automated workflows for common support scenarios, ensuring that no customer request was overlooked. Additionally, the reporting and analytics capabilities allowed Services to gain insights into customer behavior, preferences, and pain points.",
  },
  {
    id: "item-3",
    question: "Is my data safe with SaaS?",
    answer:
      "Yes. PayCollab uses encryption in transit and at rest, role-based access, and regular security reviews so your customer and billing data stays protected.",
  },
  {
    id: "item-4",
    question: "How does billing work for SaaS?",
    answer:
      "Plans are billed monthly or annually. You can change tiers as you grow, and invoices include a clear breakdown of seats and usage-based add-ons.",
  },
  {
    id: "item-5",
    question: "Do you recommend pay as you go or pre pay?",
    answer:
      "Prepay annual plans usually include a discount and predictable costs. Pay-as-you-go fits teams with variable usage—choose based on how steady your volume is.",
  },
];

const FAQ = () => {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight text-[#1a1d2f] md:text-4xl">
          Questions &amp; answers
        </h2>

        <div className="mt-10 rounded-2xl bg-gray-100 p-4 md:p-6">
          <Accordion className="w-full" defaultValue={["item-2"]}>
            {faqs.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="border-b border-gray-200/90 px-2 last:border-b-0 md:px-4"
              >
                <AccordionTrigger className="group py-5 hover:no-underline text-lg font-semibold">
                  <span className="pr-4 text-left leading-snug">
                    {item.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed md:text-base">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
