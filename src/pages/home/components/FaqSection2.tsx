import { BorderBeam } from "@/components/custom/border-beam";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { useIsMobile } from "@/hooks";
import { cn } from "@/lib/utils";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { CircleIcon, PlusIcon } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

/* -------------------------------------------------------------------------- */
/*                                Main Section                                */
/* -------------------------------------------------------------------------- */

export default function FaqSection() {
  const [value, setValue] = useState<string>("question-0");
  const isMobile = useIsMobile();

  return (
    <section className="my-4 py-10 sm:py-16 w-full bg-muted/75 dark:bg-input/25 border-y shadow-sm">
      <div className="mx-auto container max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:gap-8">
          {/* Header */}
          <motion.div
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            {...fadeLeft}
          >
            <div className="space-y-4">
              <Badge variant="outline" className="text-sm font-normal relative">
                <BorderBeam variant="outline" duration={5} size={45} />
                Česta pitanja
              </Badge>

              <h2 className="text-2xl font-semibold md:text-3xl lg:text-4xl">
                Odgovori na najčešća pitanja
              </h2>

              <p className="text-muted-foreground sm:text-lg md:text-xl text-base leading-relaxed">
                Prikupili smo pitanja koja nam korisnici najčešće postavljaju i
                dali jasne odgovore kako biste lakše donijeli odluku.
              </p>
            </div>
          </motion.div>

          {/* FAQ Columns */}
          <motion.div
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            {...fade}
            className="grid w-full gap-x-10 gap-y-3 sm:gap-y-4 lg:grid-cols-2"
          >
            {!isMobile ? (
              <>
                <FaqColumn
                  items={faqItems.slice(0, 5)}
                  value={value}
                  onChange={setValue}
                />

                <FaqColumn
                  items={faqItems.slice(5)}
                  offset={5}
                  value={value}
                  onChange={setValue}
                />
              </>
            ) : (
              <FaqColumn items={faqItems} value={value} onChange={setValue} />
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Motion                                   */
/* -------------------------------------------------------------------------- */

const fadeLeft = {
  initial: { opacity: 0, x: -50 },
  whileInView: { opacity: 1, x: 0 },
};

const fade = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
};

const itemMotion = (index: number) => ({
  initial: { opacity: 0, y: -30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: 0.2 + index * 0.15 },
});

/* -------------------------------------------------------------------------- */
/*                              Reusable Column                               */
/* -------------------------------------------------------------------------- */

function FaqColumn({
  items,
  offset = 0,
  value,
  onChange,
}: {
  items: typeof faqItems;
  offset?: number;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <Accordion
      type="single"
      collapsible
      value={value}
      onValueChange={onChange}
      className="w-full sm:space-y-4 space-y-3"
    >
      {items.map(({ question, answer }, index) => {
        const itemIndex = index + offset;

        return (
          <motion.div
            key={itemIndex}
            viewport={{ once: true }}
            {...itemMotion(index)}
            className="border-b border-border py-1 w-full last:border-b-0"
          >
            <AccordionItem value={`question-${itemIndex}`}>
              <AccordionPrimitive.Header className="flex">
                <AccordionPrimitive.Trigger
                  className={cn(
                    "flex flex-1 items-center justify-between pt-4 pb-3 transition-all",
                    "font-normal tracking-tight hover:underline",
                    "[&[data-state=open]>svg]:rotate-45",
                    "text-start sm:text-lg text-[17px]"
                  )}
                >
                  <div className="flex items-center gap-2 font-medium">
                    <CircleIcon
                      className={cn(
                        "size-2 text-foreground/70 md:hidden",
                        value === `question-${itemIndex}` && "fill-foreground"
                      )}
                    />
                    {question}
                  </div>
                  <PlusIcon className="size-5 shrink-0 text-muted-foreground transition-transform duration-200" />
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>

              <AccordionContent className="sm:text-base text-[15px] text-muted-foreground whitespace-pre-wrap">
                {answer}
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        );
      })}
    </Accordion>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Data                                     */
/* -------------------------------------------------------------------------- */

const faqItems = [
  {
    question: "Da li mi treba prethodno iskustvo ili CV?",
    answer: `Ne, za jednokratne poslove nisu potrebni ni radno iskustvo ni CV. Većina poslova može se obavljati bez prethodnog iskustva. Ukoliko imaš određene vještine ili iskustvo, to ti može otvoriti dodatne prilike, ali nije uslov za početak.`,
  },
  {
    question: "Koliko traju jednokratni poslovi?",
    answer: `Jednokratni poslovi najčešće traju nekoliko sati, jedan dan ili nekoliko dana. Ne zahtijevaju svakodnevni angažman niti dugoročnu obavezu.`,
  },
  {
    question: "Da li mogu raditi i vikendom?",
    answer: `Da, jednokratni poslovi su fleksibilni i možeš ih prihvatati onda kada ti to odgovara, uključujući i vikende. Sam biraš kada i koliko želiš raditi, u skladu sa svojim rasporedom.`,
  },
  {
    question: "Šta ako nemam prevoz?",
    answer: `Prilikom pretraživanja oglasa možeš filtrirati poslove prema lokaciji i pronaći one koji su u tvojoj blizini. Na taj način možeš raditi poslove koji ne zahtijevaju prevoz.`,
  },
  {
    question: "Kako da brzo pronađem radnika?",
    answer: `Današnji tempo života ostavlja malo vremena za traženje pomoći, posebno kada je posao jednokratan.
Umjesto dugotrajnog traženja, jednostavno objavi oglas sa jasnim opisom posla. Zainteresovani radnici će se javiti u kratkom roku, a ti biraš onog koji ti najviše odgovara.`,
  },
  {
    question: "Mogu li angažovati nekoga na više dana?",
    answer: `Na platformi možeš pronaći radnike i za kratke, brze poslove, ali i za angažmane koji traju više dana. Važno je samo da jasno definišeš šta ti je potrebno i koliko dugo posao traje. Na osnovu toga, radnici se sami prijavljuju.`,
  },
  {
    question: "Kako da odaberem radnika?",
    answer: `Na tvoj oglas može se prijaviti više radnika. Možeš odmah izabrati jednog ili kontaktirati više njih kako biste se lakše dogovorili oko detalja. Pitaj ih za prethodno iskustvo ili slične poslove koje su radili.
Brz i jasan odgovor od strane radnika obično je dobar znak da je osoba pouzdana.`,
  },
  {
    question: "Da li sam obavezan na dugoročnu saradnju?",
    answer: `Ne, poslovi su jednokratnog tipa. Kada se posao završi, nema dodatnih obaveza niti dugoročnih ugovora.`,
  },
  {
    question: "Šta ako se dogovor ne ispoštuje?",
    answer: `Ako se desi da radnik ne dođe ili da posao ne bude isplaćen prema dogovoru:

• Pokušajte prvo riješiti problem direktnom komunikacijom.
• Prijavite nam problem – ukoliko dogovor ipak ne bude ispoštovan, obratite nam se na
poslovimini@gmail.com.

Svaku prijavu provjeravamo, a korisnike koji krše pravila ili dogovore trajno uklanjamo sa platforme kako bismo zaštitili ostale članove zajednice.`,
  },
  {
    question: "Da li se korištenje platforme plaća?",
    answer: `Ne, korištenje platforme je potpuno besplatno za sve. Sav novac koji radnik zaradi ide direktno njemu u ruke.`,
  },
];
