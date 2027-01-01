import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/SectionHeading";

const faqs = [
  {
    question: "Do I need technical knowledge to work with NeuralEdge?",
    answer: "No. We explain the solutions in simple terms and guide you through the process.",
  },
  {
    question: "Do you build solutions for specific businesses?",
    answer:
      "Yes. We design custom automation and AI systems around your business processes and requirements.",
  },
  {
    question: "Can you work with the tools my business already uses?",
    answer:
      "Where supported, yes. We assess your existing tools and identify suitable integration options.",
  },
  {
    question: "How do I know what my business needs?",
    answer:
      "Start with a conversation. We can discuss your current processes, identify challenges and explore where AI or automation could help.",
  },
  {
    question: "Do you provide support after implementation?",
    answer:
      "Yes. Ongoing monitoring, maintenance and improvements can be arranged based on the service agreement.",
  },
];

export function FAQ() {
  return (
    <section aria-labelledby="faq-title" className="border-t border-border bg-surface py-20 sm:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Frequently asked questions." />

        <Accordion type="single" collapsible className="reveal border-t border-border">
          {faqs.map((faq, i) => (
            <AccordionItem key={faq.question} value={`faq-${i}`} className="border-border">
              <AccordionTrigger className="gap-6 py-6 font-display text-lg font-medium text-foreground hover:text-cyan hover:no-underline data-[state=open]:text-cyan sm:text-xl [&>svg]:size-5 [&>svg]:text-cyan">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="max-w-2xl pb-6 text-base leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
