import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const ContactForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name.trim()) {
      toast({
        title: "नाम आवश्यक है",
        description: "कृपया अपना नाम भरें।",
        variant: "destructive"
      });
      return;
    }
    
    if (!formData.phone.trim()) {
      toast({
        title: "फोन नंबर आवश्यक है",
        description: "कृपया अपना फोन नंबर भरें।",
        variant: "destructive"
      });
      return;
    }
    
    // Phone number validation (Indian format)
    const phoneRegex = /^(\+91|91|0)?[6789]\d{9}$/;
    if (!phoneRegex.test(formData.phone.replace(/\s+/g, ''))) {
      toast({
        title: "गलत फोन नंबर",
        description: "कृपया सही भारतीय फोन नंबर भरें।",
        variant: "destructive"
      });
      return;
    }
    
    if (!formData.service) {
      toast({
        title: "सेवा चुनें",
        description: "कृपया आवश्यक सेवा का प्रकार चुनें।",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "संपर्क सूत्र प्राप्त हुआ!",
      description: "हम 24 घंटे के अंदर आपसे संपर्क करेंगे। धन्यवाद!",
    });
    setFormData({ name: "", phone: "", email: "", service: "", message: "" });
  };

  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-background to-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            संपर्क करें
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            आज ही संपर्क करें और प्राप्त करें निःशुल्क सलाह। 
            हमारी सेवाओं के बारे में जानकारी के लिए कॉल करें।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <Card className="p-4 sm:p-6 lg:p-8 transition-all duration-300 hover:shadow-xl">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">संपर्क फॉर्म</h3>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name" className="text-sm sm:text-base">नाम *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="आपका नाम"
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-sm sm:text-base">फोन नंबर *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+91 8340177006"
                    required
                    className="mt-1"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email" className="text-sm sm:text-base">ईमेल</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="your.email@gmail.com"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="service" className="text-sm sm:text-base">सेवा का प्रकार *</Label>
                <Select value={formData.service} onValueChange={(value) => setFormData({...formData, service: value})}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="सेवा चुनें" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lic">LIC Insurance Plans</SelectItem>
                    <SelectItem value="wedding">Wedding Ceremony</SelectItem>
                    <SelectItem value="katha">Katha/Religious Recitation</SelectItem>
                    <SelectItem value="housewarming">Housewarming Puja</SelectItem>
                    <SelectItem value="festival">Festival Ceremonies</SelectItem>
                    <SelectItem value="other">Other Services</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="message" className="text-sm sm:text-base">संदेश</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="अपनी आवश्यकताएं बताएं..."
                  className="min-h-[80px] sm:min-h-[100px] mt-1"
                />
              </div>

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 text-sm sm:text-base">
                संपर्क भेजें
              </Button>
            </form>
          </Card>

          <div className="space-y-6 sm:space-y-8">
            <Card className="p-4 sm:p-6 transition-all duration-300 hover:shadow-lg">
              <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">संपर्क विवरण</h3>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-sm sm:text-base">+91 8340177006</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">24/7 Available</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-sm sm:text-base break-all">awadhkishor.tiwari@gmail.com</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">Email Support</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-sm sm:text-base">ग्राम मकसूदपुर, ससमुसा, गोपालगंज (बिहार)</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">200 किमी तक सेवा उपलब्ध</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-sm sm:text-base">सेवा समय</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">Mon-Sun: 6:00 AM - 10:00 PM</div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-4 sm:p-6 bg-gradient-to-br from-secondary/10 to-secondary/5 transition-all duration-300 hover:shadow-lg hover:scale-102">
              <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">आपातकालीन सेवा</h3>
              <p className="text-muted-foreground mb-3 sm:mb-4 text-sm sm:text-base">
                अगर आपको तत्काल सेवा की आवश्यकता है तो कॉल करें:
              </p>
              <div className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
                  onClick={() => window.location.href = 'tel:+918340177006'}
                >
                  <Phone className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                  तुरंत कॉल करें: +91 8340177006
                </Button>
                <div className="text-xs sm:text-sm text-center text-muted-foreground">
                  विवाह, अंतिम संस्कार, और अन्य आपातकालीन सेवाओं के लिए
                </div>
              </div>
            </Card>

            <Card className="p-4 sm:p-6 transition-all duration-300 hover:shadow-lg">
              <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">सेवा क्षेत्र</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                <div>• गोपालगंज (Gopalganj)</div>
                <div>• सीवान (Siwan)</div>
                <div>• छपरा (Chapra)</div>
                <div>• बेतिया (Bettiah)</div>
                <div>• मोतिहारी (Motihari)</div>
                <div>• सारण (Saran)</div>
                <div>• बगहा (Bagaha)</div>
                <div>• और आसपास के क्षेत्र</div>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                *Other districts available on request
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};