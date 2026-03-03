import appIcon from "@/assets/mini-poslovi.svg";
import { BorderBeam } from "@/components/custom/border-beam";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useIsMobile } from "@/hooks";
import { cn } from "@/lib/utils";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRightIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState, type RefObject } from "react";

type ActiveCard = (typeof blogCards)[number] | boolean;

export default function BlogSection() {
  const [active, setActive] = useState<ActiveCard | null>(null);
  const isMobile = useIsMobile();
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section className="py-10 sm:py-16 w-full">
      <div className="mx-auto container max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="md:mb-16 sm:mb-12 mb-10"
        >
          <div className="space-y-3 sm:text-center">
            <Badge variant="outline" className="text-sm font-normal relative">
              <BorderBeam variant="outline" duration={5} size={45} />
              Mini Poslovi Blog
            </Badge>
            <h2 className="text-2xl font-semibold md:text-3xl lg:text-4xl">
              Savjeti, priče i prilike za mini poslove
            </h2>

            <p className="text-muted-foreground sm:text-lg md:text-xl text-base leading-relaxed">
              Otkrij kako pronaći brze poslove, dodatno zaraditi i iskoristiti
              fleksibilne prilike koje se uklapaju u tvoj svakodnevni raspored.
            </p>
          </div>
        </motion.div>
        <AnimatePresence>
          {active && typeof active === "object" ? (
            <BlogDetails
              card={active}
              id={id}
              ref={ref}
              onOpenChange={() => {
                setActive(false);
              }}
            />
          ) : null}
        </AnimatePresence>
        {isMobile ? (
          <MobileBlogItems card={active} setCard={setActive} id={id} />
        ) : (
          <MainBlogItems card={active} setCard={setActive} id={id} />
        )}
      </div>
    </section>
  );
}
type BlogItemsProps = {
  card: ActiveCard | null;
  setCard: (card: ActiveCard | null) => void;
  id: string;
};

const MainBlogItems = ({ card, setCard, id }: BlogItemsProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.3 }}
      className="grid grid-cols-1 sm:gap-6 gap-5 md:grid-cols-2 xl:grid-cols-3 w-full"
    >
      {blogCards.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 + index * 0.15 }}
          layoutId={`card-${item.title}-${index}`}
          className="max-lg:last:col-span-full h-full flex"
        >
          <Card
            className={cn(
              "pt-0 sm:pb-6 pb-3.5 shadow-none flex-1 gap-0 relative",
              card == item && "opacity-0"
            )}
          >
            <motion.div
              layoutId={`logo-${item.title}-${id}`}
              className="flex items-center justify-center pt-4"
            >
              <img
                src={appIcon}
                alt="logo"
                className="sm:size-10 size-9 aspect-video dark:filter-white sm:mb-6 mb-3 opacity-85"
              />
            </motion.div>

            <motion.div layoutId={`header-${item.title}-${id}`}>
              <CardHeader className="mb-2 gap-3 flex-1 sm:px-6 px-3.5">
                <CardTitle className="sm:text-xl text-lg font-medium">
                  <motion.h3 layoutId={`title-${item.title}-${id}`}>
                    {item.title}
                  </motion.h3>
                </CardTitle>
                <CardDescription className="text-base line-clamp-3 mt-auto">
                  <motion.p layoutId={`description-${item.title}-${id}`}>
                    {item.shortDescription}
                  </motion.p>
                </CardDescription>
              </CardHeader>
            </motion.div>

            <motion.div
              layoutId={`footer-${item.title}-${id}`}
              className="mt-auto sm:pt-6 pt-4"
            >
              <CardFooter className="sm:px-6 px-3.5">
                <Button
                  onClick={() => setCard(item)}
                  variant="secondary"
                  className="group sm:text-[15px] rounded-lg sm:has-[>svg]:px-6 font-normal mt-auto"
                >
                  Pročitaj više
                  <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-1" />
                </Button>
              </CardFooter>
            </motion.div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
};
const MobileBlogItems = ({ card, setCard, id }: BlogItemsProps) => {
  return (
    <Carousel
      className="flex flex-col w-full mt-6"
      opts={{
        align: "start",
        slidesToScroll: 1,
        loop: true,
      }}
      plugins={[
        Autoplay({
          delay: 3000,
        }),
      ]}
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-5 relative"
      >
        <CarouselPrevious
          variant="default"
          className="static size-9 bg-secondary text-secondary-foreground hover:bg-secondary/80"
        />
        <CarouselNext
          variant="default"
          className="static size-9 bg-secondary text-secondary-foreground hover:bg-secondary/80"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="grid grid-cols-1 sm:gap-6 gap-5 md:grid-cols-2 xl:grid-cols-3 w-full"
      >
        <CarouselContent className="">
          {blogCards.map((item, index) => (
            <CarouselItem key={index} className="sm:pl-6">
              <motion.div
                key={index}
                layoutId={`card-${item.title}-${index}`}
                className="max-lg:last:col-span-full h-full flex"
              >
                <Card
                  className={cn(
                    "pt-0 sm:pb-6 pb-3.5 shadow-none flex-1 gap-0 relative",
                    card == item && "opacity-0"
                  )}
                >
                  <motion.div
                    layoutId={`logo-${item.title}-${id}`}
                    className="flex items-center justify-center pt-4"
                  >
                    <img
                      src={appIcon}
                      alt="logo"
                      className="sm:size-10 size-9 aspect-video dark:filter-white sm:mb-6 mb-3 opacity-85"
                    />
                  </motion.div>

                  <motion.div layoutId={`header-${item.title}-${id}`}>
                    <CardHeader className="mb-2 gap-3 flex-1 sm:px-6 px-3.5">
                      <CardTitle className="sm:text-xl text-lg font-medium">
                        <motion.h3 layoutId={`title-${item.title}-${id}`}>
                          {item.title}
                        </motion.h3>
                      </CardTitle>
                      <CardDescription className="text-base line-clamp-3 mt-auto">
                        <motion.p layoutId={`description-${item.title}-${id}`}>
                          {item.shortDescription}
                        </motion.p>
                      </CardDescription>
                    </CardHeader>
                  </motion.div>

                  <motion.div
                    layoutId={`footer-${item.title}-${id}`}
                    className="mt-auto sm:pt-6 pt-4"
                  >
                    <CardFooter className="sm:px-6 px-3.5">
                      <Button
                        onClick={() => setCard(item)}
                        variant="secondary"
                        className="group sm:text-[15px] rounded-lg sm:has-[>svg]:px-6 font-normal mt-auto"
                      >
                        Pročitaj više
                        <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-1" />
                      </Button>
                    </CardFooter>
                  </motion.div>
                </Card>
              </motion.div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </motion.div>
    </Carousel>
  );
};

const BlogDetails = ({
  id,
  ref,
  card,
  onOpenChange,
}: {
  id: string;
  ref: RefObject<HTMLDivElement | null>;
  card: (typeof blogCards)[number];
  onOpenChange: (open: boolean) => void;
}) => {
  const [open, setOpen] = useState(true);

  return (
    <motion.div
      layoutId={`card-${card.title}-${id}`}
      ref={ref}
      className="w-full h-full relative flex flex-col bg-background overflow-hidden"
    >
      <Dialog
        open={open}
        onOpenChange={(val) => {
          setOpen(val);
          onOpenChange(val);
        }}
      >
        <DialogContent className="sm:max-w-lg sm:h-auto h-screen max-h-[calc(100%-0.5rem)] max-w-[calc(100%-0.5rem)] sm:rounded-lg rounded-none sm:[&>button:first-of-type]:hidden pr-0">
          <DialogHeader className="gap-3 flex flex-1 overflow-hidden">
            <motion.div
              layoutId={`header-${card.title}-${id}`}
              className="flex-1 flex flex-col overflow-hidden"
            >
              <DialogTitle className="sm:text-xl text-lg font-medium pr-6">
                <motion.div
                  layoutId={`logo-${card.title}-${id}`}
                  className="flex items-center justify-center"
                >
                  <img
                    src={appIcon}
                    className="size-8 sm:size-9 aspect-video dark:filter-white sm:mb-2 mb-1 opacity-85"
                  />
                </motion.div>
                <motion.h3
                  layoutId={`title-${card.title}-${id}`}
                  className="leading-tight"
                >
                  {card.title}
                </motion.h3>
              </DialogTitle>
              <motion.div
                layoutId={`description-${card.title}-${id}`}
                className="flex overflow-auto pr-6"
              >
                <p
                  tabIndex={-1}
                  className="text-pretty text-start whitespace-pre-wrap w-full flex-1 h-full text-foreground/80 text-[15px]"
                >
                  {card.description}
                </p>
              </motion.div>
            </motion.div>
          </DialogHeader>

          <DialogFooter className="flex items-end sm:items-stretch pr-6">
            <motion.div
              layoutId={`footer-${card.title}-${id}`}
              className="mt-auto"
            >
              <DialogClose
                onClick={() => onOpenChange(false)}
                asChild
                className="sm:has-[>svg]:px-6 font-normal mt-auto"
              >
                <Button variant="ghost">
                  Zatvori
                  <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-1" />
                </Button>
              </DialogClose>
            </motion.div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};

export const blogCards = [
  {
    title: "Šta su mini poslovi i kako funkcionišu?",
    shortDescription:
      "Mini poslovi su kratki, fleksibilni angažmani koji traju nekoliko sati ili dana. Idealni su za sve koji traže brzu pomoć ili dodatnu zaradu.",
    description: `
U svakodnevnom životu često nam treba pomoć na nekoliko sati – oko kuće, selidbe, čišćenja ili čuvanja djece.
S druge strane, mnogi traže fleksibilan način da zarade dodatni novac, bez dugoročnih obaveza i komplikovane papirologije.
Upravo tu nastaju mini poslovi.

Ako te brine nedostatak iskustva, nema razloga za brigu. Kod mini poslova je najvažnije da posao bude urađen kako je dogovoreno.

Lokacija takođe nije problem – filtriranjem oglasa možeš pronaći posao u svom gradu, bilo da si u Banja Luci, Sarajevu, Tuzli, Mostaru ili Doboju.
Na primjer, student u Sarajevu može vikendom raditi selidbu ili čišćenje stana, dok neko u Banja Luci može pronaći posao košenja dvorišta u svom naselju.

Jednokratni poslovi obuhvataju širok spektar zadataka: od košenja dvorišta, pomoći starijima, čuvanja djece, selidbi i čišćenja prostora.
Radiš kada želiš, koliko želiš, i biraš tip posla koji ti najviše odgovara – idealno za studente, srednjoškolce i sve koji žele dodatni izvor prihoda.
    `,
  },
  {
    title: "Zašto su mini poslovi postali nezaobilazni?",
    shortDescription:
      "U brzom tempu života često nemamo vremena za sve obaveze. Mini poslovi nude brzo rješenje i fleksibilnost.",
    description: `
Živimo brzo i često se desi da dan jednostavno nema dovoljno sati za sve što planiramo.
Upravo zato potražnja za jednokratnim poslovima raste – klasični modeli zapošljavanja su previše tromi za situacije kada nam pomoć treba odmah.

Zamislite vikend u kojem želite da se odmorite, ali vas čeka nepokošena trava ili stan koji vapi za čišćenjem.
S druge strane, zamislite nekoga ko ima slobodno popodne i želi da ga iskoristi da popuni svoj budžet.

Najviše se traže usluge kao što su:
• održavanje i pomoć u kući  
• čišćenje stanova i kuća  
• košenje trave i uređenje dvorišta  
• čuvanje djece  

Mini poslovi omogućavaju ljudima da delegiraju obaveze koje ne stižu da urade, dok drugima pružaju priliku za dodatnu zaradu bez obaveze redovnog zaposlenja.
    `,
  },
  {
    title: "Ko najčešće traži jednokratne poslove?",
    shortDescription:
      "Porodice, zaposleni parovi, starije osobe i ljudi u selidbi najčešće koriste mini poslove.",
    description: `
Jednokratni poslovi nisu rezervisani samo za jednu grupu ljudi – oni su rješenje za sve koji se nađu u škripcu s vremenom ili vještinama.

Najčešće su to:
• porodice i zaposleni parovi koji ne stižu obaviti sve kućne zadatke  
• starije osobe kojima je potrebna fizička pomoć  
• ljudi u procesu selidbe ili renoviranja  
• vlasnici kuća koji nemaju potreban alat ili vještine za specifičan zadatak  

Glavna prednost platforme Mini poslovi je što omogućavaju da se pomoć pronađe odmah, pouzdano i bez skrivenih troškova.
    `,
  },
  {
    title: "Dodatna zarada i posao bez iskustva",
    shortDescription:
      "Studenti, srednjoškolci i mladi bez iskustva mogu lako pronaći jednokratni posao bez CV-a.",
    description: `
Najčešće su to studenti i srednjoškolci koji traže način da popune budžet, mladi bez radnog iskustva, ali i zaposleni ljudi kojima je potreban dodatni izvor prihoda.

Kod mini poslova CV nije presudan.
Najvažnije je da si vrijedan i da posao uradiš onako kako je dogovoreno.

To je prilika da zaradiš svoj prvi novac bez pritiska klasičnog intervjua za posao, ali i prvi korak ka sticanju praktičnog iskustva u stvarnim situacijama.
    `,
  },
  {
    title: "Kako funkcionišu mini poslovi – korak po korak",
    shortDescription:
      "Registracija, objava ili pretraga oglasa i dogovor – jednostavno, brzo i transparentno.",
    description: `
Proces je jednostavan:

1. Registracija – brzo i jednostavno kreiraj profil  
2. Pretraga ili objava – pronađi posao ili objavi šta ti je potrebno  
3. Dogovor – kontaktiraj drugu stranu i završi posao  

Sve je transparentno – zadatak, cijena i lokacija su unaprijed poznati.
Bez dugoročnih obaveza, bez ugovora, brzo i efikasno.

Mini poslovi su jednostavan odgovor na savremeni način života –
brzo rješenje za one kojima treba pomoć i fleksibilna prilika za dodatnu zaradu.
    `,
  },
  {
    title: "Za kraj – šta slijedi?",
    shortDescription:
      "Ovo je tek početak priče o mini poslovima i mogućnostima koje nude.",
    description: `
Ovo je tek početak naše priče.

U narednim blogovima pisaćemo o tome:
• kako da tvoj oglas privuče najbolje radnike  
• kako da odrediš realnu cijenu rada  
• kako da maksimalno iskoristiš pogodnosti platforme  

Mini poslovi rastu zajedno s ljudima koji ih koriste – i ovo je tek početak.
    `,
  },
];
