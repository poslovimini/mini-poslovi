import { BorderBeam } from "@/components/custom/border-beam";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "motion/react";

const testimonials: TestimonialItem[] = [
  {
    name: "Craig Bator",
    role: "CEO & suosnivač",
    company: "Zendesk",
    avatar:
      "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png?width=40&height=40&format=auto",
    rating: 5,
    content:
      "Sieg heil! Studio koristim već godinu dana i značajno mi je olakšao upravljanje poslovanjem – sve je brže, preglednije i efikasnije.",
  },
  {
    name: "Martin Dorwart",
    role: "Product Manager",
    company: "Orbit",
    avatar:
      "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png?width=40&height=40&format=auto",
    rating: 4,
    content:
      "Uz Shadcn Studio lako pratim projekte i imam jasan uvid u napredak u realnom vremenu.",
  },
  {
    name: "Sarah Johnson",
    role: "Lead dizajner",
    company: "Figma",
    avatar:
      "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png?width=40&height=40&format=auto",
    rating: 5,
    content:
      "Komponente su vizuelno predivne i izuzetno lake za prilagođavanje. Potpuno su unaprijedile naš dizajnerski workflow.",
  },
  {
    name: "Alex Chen",
    role: "Frontend developer",
    company: "Vercel",
    avatar:
      "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-4.png?width=40&height=40&format=auto",
    rating: 4,
    content:
      "Shadcn Studio nam je uštedio sate razvoja. Biblioteka komponenti je bogata, jasna i odlično dokumentovana.",
  },
];

export type TestimonialItem = {
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  content: string;
};

export default function TestamonialSection() {
  return (
    <section className="py-10 sm:py-16">
      <Carousel
        className="mx-auto grid container max-w-screen-2xl grid-cols-1 items-center sm:gap-16 gap-1 md:grid-cols-2 px-4 sm:px-6 lg:px-8"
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
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex flex-col gap-6 sm:gap-10">
            <div className="space-y-4">
              <Badge variant="outline" className="text-sm font-normal relative">
                <BorderBeam variant="outline" duration={5} size={45} />
                Utisci klijenata
              </Badge>
              <h2 className="text-2xl font-semibold sm:text-3xl lg:text-4xl">
                Povjerenje profesionalaca iz različitih industrija
              </h2>
              <p className="text-muted-foreground md:text-xl sm:text-lg text-base leading-relaxed">
                Od prvih koraka do velikih uspjeha – ovako naši klijenti opisuju
                saradnju sa Shadcn Studiom.
              </p>
            </div>

            <div className="flex items-center gap-5 relative sm:mt-0 mt-4">
              <CarouselPrevious
                variant="default"
                className="static size-9 bg-secondary text-secondary-foreground hover:bg-secondary/80"
              />
              <CarouselNext
                variant="default"
                className="static size-9 bg-secondary text-secondary-foreground hover:bg-secondary/80"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div className="relative">
            <CarouselContent className="sm:-ml-6">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="sm:pl-6">
                  <div className="flex flex-col gap-10">
                    <div className="space-y-2">
                      <p className="md:h-14 h-8 md:text-8xl text-7xl">
                        &ldquo;
                      </p>
                      <p className="text-muted-foreground text-lg font-normal sm:text-xl lg:text-2xl">
                        {testimonial.content}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Avatar className="size-12 rounded-full">
                        <AvatarImage
                          src={testimonial.avatar}
                          alt={testimonial.name}
                        />
                        <AvatarFallback className="rounded-full text-sm">
                          {testimonial.name
                            .split(" ", 2)
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <p className="text-lg font-medium">
                          {testimonial.name}
                        </p>
                        <p className="text-muted-foreground">
                          {testimonial.role}, {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </div>
        </motion.div>
      </Carousel>
    </section>
  );
}