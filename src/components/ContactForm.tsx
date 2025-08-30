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
    toast({
      title: "संपर्क सूत्र प्राप्त हुआ!",
      description: "हम जल्दी ही आपसे संपर्क करेंगे। धन्यवाद!",
    });
    setFormData({ name: "", phone: "", email: "", service: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-background to-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            संपर्क करें
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            आज ही संपर्क करें और प्राप्त करें निःशुल्क सलाह। 
            हमारी सेवाओं के बारे में जानकारी के लिए कॉल करें।
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="p-8">
            <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">नाम *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="आपका नाम"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">फोन नंबर *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+91 8340177006"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email">ईमेल</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="your.email@gmail.com"
                />
              </div>

              <div>
                <Label htmlFor="service">सेवा का प्रकार *</Label>
                <Select value={formData.service} onValueChange={(value) => setFormData({...formData, service: value})}>
                  <SelectTrigger>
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
                <Label htmlFor="message">संदेश</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="अपनी आवश्यकताएं बताएं..."
                  className="min-h-[100px]"
                />
              </div>

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                संपर्क भेजें
              </Button>
            </form>
          </Card>

          <div className="space-y-8">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-medium">+91 8340177006</div>
                    <div className="text-sm text-muted-foreground">24/7 Available</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-medium">awadhkishor.tiwari@gmail.com</div>
                    <div className="text-sm text-muted-foreground">Email Support</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-medium">ग्राम मकसूदपुर, ससमुसा, गोपालगंज (बिहार)</div>
                    <div className="text-sm text-muted-foreground">200 किमी तक सेवा उपलब्ध</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-medium">Available Hours</div>
                    <div className="text-sm text-muted-foreground">Mon-Sun: 6:00 AM - 10:00 PM</div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-secondary/10 to-secondary/5">
              <h3 className="text-xl font-bold mb-4">Emergency Services</h3>
              <p className="text-muted-foreground mb-4">
                अगर आपको तत्काल सेवा की आवश्यकता है तो कॉल करें:
              </p>
              <div className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
                  onClick={() => window.location.href = 'tel:+918340177006'}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  तुरंत कॉल करें: +91 8340177006
                </Button>
                <div className="text-sm text-center text-muted-foreground">
                  विवाह, अंतिम संस्कार, और अन्य आपातकालीन सेवाओं के लिए
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">Service Areas</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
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