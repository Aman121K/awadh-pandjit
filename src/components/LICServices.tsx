import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, TrendingUp, Heart, Users } from "lucide-react";
import licImage from "@/assets/lic-services.jpg";

export const LICServices = () => {
  const licPlans = [
    {
      name: "LIC Jeevan Anand",
      type: "Endowment Plan",
      minAge: 18,
      maxAge: 50,
      term: "15-35 years",
      premium: "₹478/month",
      coverage: "₹1 Crore",
      benefits: ["Life Cover", "Maturity Benefits", "Bonus"],
      popular: true
    },
    {
      name: "LIC Term Plan",
      type: "Pure Term Insurance",
      minAge: 18,
      maxAge: 65,
      term: "10-40 years", 
      premium: "₹350/month",
      coverage: "₹50 Lakh",
      benefits: ["High Coverage", "Low Premium", "Tax Benefits"],
      popular: true
    },
    {
      name: "LIC Bima Jyoti",
      type: "Savings Plan",
      minAge: 90,
      maxAge: 12,
      term: "20 years",
      premium: "₹850/month",
      coverage: "₹2 Lakh",
      benefits: ["Guaranteed Returns", "Maturity Benefits", "Rider Options"],
      popular: false
    },
    {
      name: "LIC Pension Plans",
      type: "Retirement Plan",
      minAge: 30,
      maxAge: 65,
      term: "5-30 years",
      premium: "₹1200/month",
      coverage: "Monthly Pension",
      benefits: ["Regular Income", "Vesting Benefits", "Family Pension"],
      popular: false
    }
  ];

  return (
    <section id="lic-services" className="py-20 bg-gradient-to-b from-background to-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary text-primary">
            LIC Insurance Services
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            जीवन बीमा योजनाएं
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Life Insurance Corporation of India की सभी लोकप्रिय योजनाएं। 
            आपकी आर्थिक सुरक्षा के लिए बेहतरीन विकल्प।
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img 
              src={licImage} 
              alt="LIC consultation services"
              className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
            />
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl font-bold mb-4">LIC एजेंट - अवध किशोर तिवारी</h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                भारतीय जीवन बीमा निगम के अधिकृत एजेंट से करवाएं अपना बीमा। 
                3+ वर्षों के अनुभव के साथ गोपालगंज-सीवान क्षेत्र में सभी प्रकार की LIC पॉलिसी और निवेश योजनाओं की संपूर्ण जानकारी।
              </p>
              <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                <h4 className="font-semibold text-primary mb-2">विशेषताएं:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• 3+ वर्ष का LIC अनुभव</li>
                  <li>• गोपालगंज-सीवान क्षेत्र में 200 किमी तक सेवा</li>
                  <li>• सभी LIC योजनाओं की विशेषज्ञता</li>
                  <li>• ग्राम मकसूदपुर, ससमुसा स्थित</li>
                </ul>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-primary/10 rounded-lg border border-primary/20 hover:bg-primary/15 transition-colors">
                <Shield className="h-8 w-8 text-primary" />
                <div>
                  <div className="text-lg font-semibold">3+</div>
                  <div className="text-xs text-muted-foreground">वर्ष अनुभव</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-secondary/10 rounded-lg border border-secondary/20 hover:bg-secondary/15 transition-colors">
                <Users className="h-8 w-8 text-secondary" />
                <div>
                  <div className="text-lg font-semibold">200+</div>
                  <div className="text-xs text-muted-foreground">संतुष्ट ग्राहक</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-accent/10 rounded-lg border border-accent/20 hover:bg-accent/15 transition-colors">
                <TrendingUp className="h-8 w-8 text-accent" />
                <div>
                  <div className="text-lg font-semibold">200</div>
                  <div className="text-xs text-muted-foreground">किमी क्षेत्र</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-primary/10 rounded-lg border border-primary/20 hover:bg-primary/15 transition-colors">
                <Heart className="h-8 w-8 text-primary" />
                <div>
                  <div className="text-lg font-semibold">24/7</div>
                  <div className="text-xs text-muted-foreground">सेवा उपलब्ध</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {licPlans.map((plan, index) => (
            <Card key={index} className={`p-6 relative overflow-hidden transition-all duration-300 hover:shadow-xl ${plan.popular ? 'border-primary shadow-lg' : ''}`}>
              {plan.popular && (
                <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                  Popular
                </Badge>
              )}
              
              <div className="mb-4">
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <Badge variant="outline" className="text-xs">
                  {plan.type}
                </Badge>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Premium</span>
                  <span className="font-semibold text-primary">{plan.premium}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Coverage</span>
                  <span className="font-semibold">{plan.coverage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Age</span>
                  <span className="font-semibold">{plan.minAge}-{plan.maxAge} years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Term</span>
                  <span className="font-semibold">{plan.term}</span>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-medium mb-2 text-sm">Key Benefits:</h4>
                <ul className="text-xs text-muted-foreground space-y-1">
                  {plan.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-1">
                      <span className="w-1 h-1 bg-primary rounded-full"></span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <Button 
                className={`w-full ${plan.popular ? 'bg-primary hover:bg-primary/90' : ''}`}
                variant={plan.popular ? "default" : "outline"}
              >
                Get Quote
              </Button>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Schedule Free Consultation
          </Button>
        </div>
      </div>
    </section>
  );
};