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
            <div className="flex items-center gap-4">
              <Shield className="h-12 w-12 text-primary" />
              <div>
                <h3 className="text-2xl font-semibold">Trusted LIC Agent</h3>
                <p className="text-muted-foreground">15+ years experience</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <TrendingUp className="h-12 w-12 text-primary" />
              <div>
                <h3 className="text-2xl font-semibold">Best Premium Rates</h3>
                <p className="text-muted-foreground">Competitive pricing guaranteed</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Heart className="h-12 w-12 text-primary" />
              <div>
                <h3 className="text-2xl font-semibold">Family Protection</h3>
                <p className="text-muted-foreground">Complete financial security</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Users className="h-12 w-12 text-primary" />
              <div>
                <h3 className="text-2xl font-semibold">500+ Happy Families</h3>
                <p className="text-muted-foreground">Serving Bihar communities</p>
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