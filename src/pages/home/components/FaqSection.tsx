import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export type FAQItem = {
  question: string;
  answer: string;
};

const faqItems = [
  {
    question: "Čime se vaša kompanija bavi?",
    answer:
      "Specijalizovani smo za izradu kvalitetnih i pouzdanih rješenja prilagođenih potrebama firmi i pojedinaca. Bilo da je u pitanju digitalni proizvod, kreativna usluga ili potpuno prilagođeno rješenje – fokusirani smo na dugoročnu vrijednost.",
  },
  {
    question: "Koje usluge nudite?",
    answer:
      "Nudimo širok spektar usluga, uključujući web razvoj, grafički dizajn, digitalni marketing i izradu prilagođenih softverskih rješenja. Sa svakim klijentom radimo blisko kako bismo kreirali strategiju koja vodi ka konkretnim rezultatima.",
  },
];

export default function FaqSection() {
  return (
    <section className="py-8 sm:py-16 bg-accent/15 shadow-sm border-y dark:bg-accent/15 w-full">
      <div className="mx-auto container max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="space-y-4">
              <Badge variant="outline" className="text-sm font-normal">
                Česta pitanja
              </Badge>
              <h2 className="text-2xl font-semibold md:text-3xl lg:text-4xl">
                Odgovori na najčešća pitanja
              </h2>
              <p className="text-muted-foreground sm:text-lg md:text-xl text-base leading-relaxed">
                Prikupili smo pitanja koja nam klijenti najčešće postavljaju i
                dali jasne odgovore kako biste lakše donijeli pravu odluku.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex justify-end"
          >
            <div className="space-y-7 lg:w-[80%]">
              {faqItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: -30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.15 }}
                >
                  <Card className="shadow-none hover:shadow-lg">
                    <CardContent className="space-y-2">
                      <h3 className="text-xl font-medium">{item.question}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {item.answer}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: 0.9 + faqItems.length * 0.15,
                }}
              >
                <Button
                  variant="link"
                  disabled
                  className="h-auto p-0 text-base underline opacity-50 pointer-events-none"
                  asChild
                >
                  <a href="#">Pogledajte sva česta pitanja (uskoro)</a>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
