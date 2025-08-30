import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Star } from "lucide-react";
import panditImage from "@/assets/pandit-services.jpg";

export const PanditServices = () => {
  const services = [
    {
      name: "विवाह संस्कार",
      hindi: "Wedding Ceremonies",
      duration: "4-6 hours",
      price: "₹5,000 - ₹15,000",
      description: "संपूर्ण विवाह विधि, मंत्रोच्चारण, और रीति-रिवाज",
      includes: ["फेरे", "कन्यादान", "सिंदूरदान", "मंगलाष्टक"],
      popular: true
    },
    {
      name: "कत्था पाठ",
      hindi: "Katha Recitation", 
      duration: "2-3 hours",
      price: "₹1,500 - ₹3,000",
      description: "रामायण, भागवत, और अन्य धार्मिक कथाओं का पाठ",
      includes: ["रामकथा", "कृष्णकथा", "शिवकथा", "देवी कथा"],
      popular: true
    },
    {
      name: "गृह प्रवेश पूजा",
      hindi: "Housewarming Ceremony",
      duration: "2-3 hours", 
      price: "₹2,000 - ₹5,000",
      description: "नए घर में प्रवेश के लिए शुभ मुहूर्त और पूजा विधान",
      includes: ["गणेश पूजा", "वास्तु शांति", "हवन", "आरती"],
      popular: false
    },
    {
      name: "जन्मदिन पूजा",
      hindi: "Birthday Celebrations",
      duration: "1-2 hours",
      price: "₹800 - ₹2,000", 
      description: "जन्मदिन पर विशेष पूजा और आशीर्वाद",
      includes: ["गणेश पूजा", "आयुष्य होम", "आरती", "प्रसाद"],
      popular: false
    },
    {
      name: "त्योहारी पूजा",
      hindi: "Festival Ceremonies",
      duration: "1-4 hours",
      price: "₹1,000 - ₹4,000",
      description: "दुर्गा पूजा, लक्ष्मी पूजा, गणेश चतुर्थी आदि",
      includes: ["विशेष पूजा", "हवन", "आरती", "भोग"],
      popular: true
    },
    {
      name: "संस्कार विधि",
      hindi: "Life Ceremonies", 
      duration: "2-4 hours",
      price: "₹2,500 - ₹7,000",
      description: "जनेऊ, नामकरण, मुंडन आदि संस्कार",
      includes: ["मंत्रोच्चारण", "हवन", "आशीर्वाद", "प्रसाद"],
      popular: false
    }
  ];

  const testimonials = [
    { name: "राजेश कुमार", location: "पटना", rating: 5, text: "बहुत ही अच्छे पंडित जी हैं। पूरी विधि से पूजा करते हैं।" },
    { name: "सुनीता देवी", location: "गया", rating: 5, text: "हमारे बेटे के विवाह में पंडित जी ने बहुत अच्छी सेवा दी।" },
    { name: "अमित झा", location: "भागलपुर", rating: 5, text: "समय पर आते हैं और सभी रीति-रिवाज़ सही तरीके से करते हैं।" }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookService = (serviceName: string) => {
    // Scroll to appointment booking with service pre-selected
    scrollToSection('appointment');
    // You can also implement a way to pre-select the service in the appointment form
  };

  return (
    <section id="pandit-services" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-secondary/5 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <Badge variant="outline" className="mb-3 sm:mb-4 border-secondary text-secondary text-xs sm:text-sm">
            Pandit Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            धार्मिक सेवाएं
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            बिहार की पारंपरिक रीति-रिवाज के अनुसार सभी धार्मिक संस्कारों की व्यवस्था। 
            अनुभवी पंडित जी द्वारा संपूर्ण विधि-विधान।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 sm:mb-16">
          <div className="space-y-6 sm:space-y-8 order-2 lg:order-1">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">पंडित अवध किशोर तिवारी</h3>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-3 sm:mb-4">
                10+ वर्षों का अनुभव रखने वाले पंडित जी से करवाएं अपने सभी धार्मिक कार्य। 
                वाराणसी से संस्कृत की शिक्षा प्राप्त, बिहार की संस्कृति और परंपरा के अनुसार संपूर्ण विधि-विधान।
              </p>
              <div className="bg-secondary/5 p-3 sm:p-4 rounded-lg border border-secondary/20">
                <h4 className="font-semibold text-secondary mb-2 text-sm sm:text-base">शिक्षा व योग्यता:</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">वाराणसी से संस्कृत की शिक्षा प्राप्त</p>
                <p className="text-xs sm:text-sm text-muted-foreground">गोपालगंज-सीवान क्षेत्र में 200 किमी तक सेवा</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="text-center p-3 sm:p-4 bg-secondary/10 rounded-lg border border-secondary/20 hover:bg-secondary/15 transition-colors">
                <div className="text-xl sm:text-2xl font-bold text-secondary">300+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">संस्कार संपन्न</div>
              </div>
              <div className="text-center p-3 sm:p-4 bg-secondary/10 rounded-lg border border-secondary/20 hover:bg-secondary/15 transition-colors">
                <div className="text-xl sm:text-2xl font-bold text-secondary">10+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">वर्ष का अनुभव</div>
              </div>
              <div className="text-center p-3 sm:p-4 bg-accent/10 rounded-lg border border-accent/20 hover:bg-accent/15 transition-colors">
                <div className="text-xl sm:text-2xl font-bold text-accent">200</div>
                <div className="text-xs sm:text-sm text-muted-foreground">किमी सेवा क्षेत्र</div>
              </div>
              <div className="text-center p-3 sm:p-4 bg-primary/10 rounded-lg border border-primary/20 hover:bg-primary/15 transition-colors">
                <div className="text-xl sm:text-2xl font-bold text-primary">वाराणसी</div>
                <div className="text-xs sm:text-sm text-muted-foreground">संस्कृत शिक्षा</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-muted-foreground text-sm sm:text-base">4.9/5 Rating from 100+ families</span>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <img 
              src={panditImage} 
              alt="Traditional wedding ceremony"
              className="rounded-2xl shadow-2xl w-full h-[300px] sm:h-[400px] object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {services.map((service, index) => (
            <Card key={index} className={`p-4 sm:p-6 transition-all duration-300 hover:shadow-xl ${service.popular ? 'border-secondary shadow-lg' : ''}`}>
              {service.popular && (
                <Badge className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-secondary text-secondary-foreground text-xs">
                  लोकप्रिय
                </Badge>
              )}
              
              <div className="mb-3 sm:mb-4">
                <h3 className="text-lg sm:text-xl font-semibold mb-1">{service.name}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground italic">{service.hindi}</p>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">{service.description}</p>

              <div className="space-y-1 sm:space-y-2 mb-3 sm:mb-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-secondary flex-shrink-0" />
                  <span>{service.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <span className="text-secondary font-semibold">{service.price}</span>
                </div>
              </div>

              <div className="mb-4 sm:mb-6">
                <h4 className="font-medium mb-2 text-xs sm:text-sm">Includes:</h4>
                <ul className="text-xs text-muted-foreground space-y-1">
                  {service.includes.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-1">
                      <span className="w-1 h-1 bg-secondary rounded-full flex-shrink-0"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Button 
                className={`w-full text-xs sm:text-sm ${service.popular ? 'bg-secondary hover:bg-secondary/90' : ''}`}
                variant={service.popular ? "default" : "outline"}
                onClick={() => handleBookService(service.name)}
              >
                अभी बुक करें
              </Button>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-secondary/10 to-secondary/5 rounded-3xl p-6 sm:p-8 mb-8 sm:mb-12">
          <h3 className="text-xl sm:text-2xl font-bold text-center mb-6 sm:mb-8">ग्राहक संतुष्टि</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-4 sm:p-6 bg-card/50 backdrop-blur">
                <div className="flex items-center gap-1 mb-2 sm:mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 sm:h-4 sm:w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm mb-3 sm:mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-medium text-xs sm:text-sm">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {testimonial.location}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-sm sm:text-base"
            onClick={() => scrollToSection('appointment')}
          >
            <Calendar className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
            आज ही संस्कार बुक करें
          </Button>
        </div>
      </div>
    </section>
  );
};
