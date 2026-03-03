import { ScrollArea } from "@/components/ui/scroll-area";
import Background from "./components/Background";
import BlogSection from "./components/BlogSection";
import FaqSection from "./components/FaqSection2";
import FooterSection from "./components/FooterSection";
import HeroSection from "./components/HeroSection";
import TestamonialSection from "./components/TestamonialSection";
import { Separator } from "@/components/ui/separator";

export default function HomePage() {
  return (
    <div className="relative h-full flex flex-col w-full">
      <Background />
      <ScrollArea className="w-full overflow-auto">
        <div className="flex w-full flex-col items-center">
          <HeroSection />
          <Separator />
          <BlogSection />
          <FaqSection />
          
          <FooterSection />
        </div>
      </ScrollArea>
    </div>
  );
}
