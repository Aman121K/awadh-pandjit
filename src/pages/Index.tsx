import { Hero } from "@/components/Hero";
import { ProfileSection } from "@/components/ProfileSection";
import { LICServices } from "@/components/LICServices";
import { LICPremiumCalculator } from "@/components/LICPremiumCalculator";
import { PanditServices } from "@/components/PanditServices";
import { Gallery } from "@/components/Gallery";
import { AppointmentBooking } from "@/components/AppointmentBooking";
import { ContactForm } from "@/components/ContactForm";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <ProfileSection />
      <LICServices />
      <LICPremiumCalculator />
      <PanditServices />
      <Gallery />
      <AppointmentBooking />
      <ContactForm />
    </div>
  );
};

export default Index;
