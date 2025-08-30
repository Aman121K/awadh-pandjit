import { Hero } from "@/components/Hero";
import { LICServices } from "@/components/LICServices";
import { PanditServices } from "@/components/PanditServices";
import { ContactForm } from "@/components/ContactForm";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <LICServices />
      <PanditServices />
      <ContactForm />
    </div>
  );
};

export default Index;
