import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, Mail, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

export const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
      
      <div className="container mx-auto px-4 py-8 sm:py-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent leading-tight">
            Awadh Kishor Tiwari
          </h1>
          <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold mb-4 sm:mb-6 text-primary">
            पंडित जी & LIC एजेंट
          </div>
          
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed px-4">
            आपकी आर्थिक सुरक्षा और धार्मिक संस्कारों के लिए विश्वसनीय सेवाएं। 
            <span className="block mt-2">गोपालगंज-सीवान क्षेत्र में 200 किमी तक जीवन बीमा और पारंपरिक पूजा-पाठ की संपूर्ण व्यवस्था।</span>
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-6 mb-6 sm:mb-8 text-sm sm:text-base lg:text-lg px-4">
            <div className="bg-primary/10 px-3 sm:px-4 py-2 rounded-full border border-primary/20 text-center">
              <span className="font-semibold text-primary">10+ वर्ष</span> पंडिताई का अनुभव
            </div>
            <div className="bg-secondary/10 px-3 sm:px-4 py-2 rounded-full border border-secondary/20 text-center">
              <span className="font-semibold text-secondary">3+ वर्ष</span> LIC का अनुभव
            </div>
            <div className="bg-accent/10 px-3 sm:px-4 py-2 rounded-full border border-accent/20 text-center">
              <span className="font-semibold text-accent">वाराणसी</span> से संस्कृत शिक्षा
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12 px-4">
            <Card className="p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 hover:shadow-lg transition-all duration-300">
              <div className="text-primary text-3xl sm:text-4xl mb-3 sm:mb-4">🛡️</div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-2 sm:mb-3">LIC Insurance Services</h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">
                जीवन बीमा की सभी योजनाएं, प्रीमियम कैलकुलेशन, और नई पॉलिसी की सुविधा
              </p>
              <Button 
                variant="outline" 
                className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground text-sm sm:text-base"
                onClick={() => scrollToSection('lic-services')}
              >
                LIC योजनाएं देखें
              </Button>
            </Card>

            <Card className="p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20 hover:shadow-lg transition-all duration-300">
              <div className="text-secondary text-3xl sm:text-4xl mb-3 sm:mb-4">🕉️</div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-2 sm:mb-3">Pandit Services</h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">
                कत्था, विवाह, गृह प्रवेश, और सभी धार्मिक संस्कारों की व्यवस्था
              </p>
              <Button 
                variant="outline" 
                className="w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground text-sm sm:text-base"
                onClick={() => scrollToSection('pandit-services')}
              >
                संस्कार बुक करें
              </Button>
            </Card>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 mb-6 sm:mb-8 text-xs sm:text-sm px-4">
            <div className="flex items-center justify-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <Phone className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
              <span className="break-all">+91 8340177006</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <Mail className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
              <span className="break-all">awadhkishor.tiwari@gmail.com</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <MapPin className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
              <span className="text-center">ग्राम मकसूदपुर, ससमुसा, गोपालगंज (बिहार)</span>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 border border-primary/20 mx-4">
            <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 text-center">सेवा क्षेत्र</h3>
            <p className="text-center text-muted-foreground text-sm sm:text-base">
              गोपालगंज-सीवान और आसपास के 200 किमी क्षेत्र में पूजा-पाठ और LIC की सेवाएं उपलब्ध
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all transform hover:scale-105 text-sm sm:text-base w-full sm:w-auto"
              onClick={() => scrollToSection('contact')}
            >
              निःशुल्क सलाह लें
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground transition-all transform hover:scale-105 text-sm sm:text-base w-full sm:w-auto"
              onClick={() => window.location.href = 'tel:+918340177006'}
            >
              तत्काल सेवा के लिए कॉल करें
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};