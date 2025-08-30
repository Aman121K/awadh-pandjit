import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, Mail, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src={heroImage} 
          alt="Professional services background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/90" />
      </div>
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Pandit Ji & LIC Agent
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            आपकी आर्थिक सुरक्षा और धार्मिक संस्कारों के लिए विश्वसनीय सेवाएं। 
            <span className="block mt-2">बिहार में जीवन बीमा और पारंपरिक पूजा-पाठ की संपूर्ण व्यवस्था।</span>
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 hover:shadow-lg transition-all duration-300">
              <div className="text-primary text-4xl mb-4">🛡️</div>
              <h3 className="text-2xl font-semibold mb-3">LIC Insurance Services</h3>
              <p className="text-muted-foreground mb-4">
                जीवन बीमा की सभी योजनाएं, प्रीमियम कैलकुलेशन, और नई पॉलिसी की सुविधा
              </p>
              <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                View LIC Plans
              </Button>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20 hover:shadow-lg transition-all duration-300">
              <div className="text-secondary text-4xl mb-4">🕉️</div>
              <h3 className="text-2xl font-semibold mb-3">Pandit Services</h3>
              <p className="text-muted-foreground mb-4">
                कत्था, विवाह, गृह प्रवेश, और सभी धार्मिक संस्कारों की व्यवस्था
              </p>
              <Button variant="outline" className="w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground">
                Book Ceremony
              </Button>
            </Card>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-4 w-4" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="h-4 w-4" />
              <span>panditji.lic@gmail.com</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>Patna, Bihar</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all">
              Get Free Consultation
            </Button>
            <Button size="lg" variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground">
              Emergency Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};