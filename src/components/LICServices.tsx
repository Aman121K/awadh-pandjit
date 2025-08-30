import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, TrendingUp, Heart, Users, Sparkles, AlertCircle, Calculator } from "lucide-react";
import licImage from "@/assets/lic-services.jpg";
import { activeLICPlans, getNewPlans, formatCurrency, getLICUpdates } from "@/services/licDataService";
import { useState, useEffect } from "react";

export const LICServices = () => {
  const [licUpdates, setLicUpdates] = useState<any>(null);
  
  useEffect(() => {
    const fetchUpdates = async () => {
      const updates = await getLICUpdates();
      setLicUpdates(updates);
    };
    fetchUpdates();
  }, []);

  const newPlans = getNewPlans();
  const displayPlans = activeLICPlans.slice(0, 6); // Show first 6 plans

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGetDetails = (planName: string) => {
    // You can implement plan details modal or navigation here
    alert(`${planName} की विस्तृत जानकारी के लिए संपर्क करें: +91 8340177006`);
  };

  const handleCalculatePremium = (planName: string) => {
    // Scroll to premium calculator section
    scrollToSection('premium-calculator');
  };

  return (
    <section id="lic-services" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-background to-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <Badge variant="outline" className="mb-3 sm:mb-4 border-primary text-primary text-xs sm:text-sm">
            LIC Insurance Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            जीवन बीमा योजनाएं
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Life Insurance Corporation of India की सभी लोकप्रिय योजनाएं। 
            आपकी आर्थिक सुरक्षा के लिए बेहतरीन विकल्प।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 sm:mb-16">
          <div className="order-2 lg:order-1">
            <img 
              src={licImage} 
              alt="LIC consultation services"
              className="rounded-2xl shadow-2xl w-full h-[300px] sm:h-[400px] object-cover"
            />
          </div>
          
          <div className="space-y-4 sm:space-y-6 order-1 lg:order-2">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">LIC एजेंट - अवध किशोर तिवारी</h3>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-3 sm:mb-4">
                भारतीय जीवन बीमा निगम के अधिकृत एजेंट से करवाएं अपना बीमा। 
                3+ वर्षों के अनुभव के साथ गोपालगंज-सीवान क्षेत्र में सभी प्रकार की LIC पॉलिसी और निवेश योजनाओं की संपूर्ण जानकारी।
              </p>
              <div className="bg-primary/5 p-3 sm:p-4 rounded-lg border border-primary/20">
                <h4 className="font-semibold text-primary mb-2 text-sm sm:text-base">विशेषताएं:</h4>
                <ul className="text-xs sm:text-sm text-muted-foreground space-y-1">
                  <li>• 3+ वर्ष का LIC अनुभव</li>
                  <li>• गोपालगंज-सीवान क्षेत्र में 200 किमी तक सेवा</li>
                  <li>• सभी LIC योजनाओं की विशेषज्ञता</li>
                  <li>• ग्राम मकसूदपुर, ससमुसा स्थित</li>
                </ul>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-primary/10 rounded-lg border border-primary/20 hover:bg-primary/15 transition-colors">
                <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-primary flex-shrink-0" />
                <div>
                  <div className="text-base sm:text-lg font-semibold">3+</div>
                  <div className="text-xs text-muted-foreground">वर्ष अनुभव</div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-secondary/10 rounded-lg border border-secondary/20 hover:bg-secondary/15 transition-colors">
                <Users className="h-6 w-6 sm:h-8 sm:w-8 text-secondary flex-shrink-0" />
                <div>
                  <div className="text-base sm:text-lg font-semibold">200+</div>
                  <div className="text-xs text-muted-foreground">संतुष्ट ग्राहक</div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-accent/10 rounded-lg border border-accent/20 hover:bg-accent/15 transition-colors">
                <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8 text-accent flex-shrink-0" />
                <div>
                  <div className="text-base sm:text-lg font-semibold">200</div>
                  <div className="text-xs text-muted-foreground">किमी क्षेत्र</div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-primary/10 rounded-lg border border-primary/20 hover:bg-primary/15 transition-colors">
                <Heart className="h-6 w-6 sm:h-8 sm:w-8 text-primary flex-shrink-0" />
                <div>
                  <div className="text-base sm:text-lg font-semibold">24/7</div>
                  <div className="text-xs text-muted-foreground">सेवा उपलब्ध</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* New Plans Highlight */}
        {newPlans.length > 0 && (
          <div className="mb-12 sm:mb-16">
            <div className="text-center mb-6 sm:mb-8">
              <Badge variant="outline" className="mb-3 sm:mb-4 border-secondary text-secondary text-xs sm:text-sm">
                <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                नवीन लॉन्च 2024
              </Badge>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">नई LIC योजनाएं</h3>
              <p className="text-muted-foreground text-sm sm:text-base">
                LIC की नवीनतम और बेहतरीन योजनाएं - बेहतर लाभ के साथ
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
              {newPlans.map((plan, index) => (
                <Card key={index} className="p-4 sm:p-6 relative overflow-hidden border-secondary shadow-lg hover:shadow-xl transition-all duration-300">
                  <Badge className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-secondary text-secondary-foreground text-xs">
                    <Sparkles className="h-3 w-3 mr-1" />
                    New 2024
                  </Badge>
                  
                  <div className="mb-3 sm:mb-4">
                    <h3 className="text-lg sm:text-xl font-semibold mb-2">{plan.name}</h3>
                    <Badge variant="outline" className="text-xs border-secondary text-secondary">
                      {plan.category}
                    </Badge>
                  </div>

                  <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                    <div className="flex justify-between">
                      <span className="text-xs sm:text-sm text-muted-foreground">Plan No.</span>
                      <span className="font-semibold text-secondary text-xs sm:text-sm">{plan.planNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs sm:text-sm text-muted-foreground">Min Sum Assured</span>
                      <span className="font-semibold text-xs sm:text-sm">{formatCurrency(plan.minSumAssured)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs sm:text-sm text-muted-foreground">Age</span>
                      <span className="font-semibold text-xs sm:text-sm">{plan.minAge}-{plan.maxAge} years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs sm:text-sm text-muted-foreground">Term</span>
                      <span className="font-semibold text-xs sm:text-sm">{plan.policyTerm}</span>
                    </div>
                  </div>

                  <div className="mb-4 sm:mb-6">
                    <h4 className="font-medium mb-2 text-xs sm:text-sm">Key Features:</h4>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {plan.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-1">
                          <span className="w-1 h-1 bg-secondary rounded-full flex-shrink-0"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button 
                    className="w-full bg-secondary hover:bg-secondary/90 text-xs sm:text-sm"
                    onClick={() => handleGetDetails(plan.name)}
                  >
                    विवरण देखें
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* All Active Plans */}
        <div className="mb-12 sm:mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8">सभी LIC योजनाएं</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {displayPlans.map((plan, index) => (
              <Card key={index} className={`p-4 sm:p-6 relative overflow-hidden transition-all duration-300 hover:shadow-xl ${plan.isPopular ? 'border-primary shadow-lg' : ''}`}>
                {plan.isPopular && (
                  <Badge className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-primary text-primary-foreground text-xs">
                    लोकप्रिय
                  </Badge>
                )}
                {plan.isNew && (
                  <Badge className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-secondary text-secondary-foreground text-xs">
                    New
                  </Badge>
                )}
                
                <div className="mb-3 sm:mb-4">
                  <h3 className="text-base sm:text-lg font-semibold mb-2">{plan.name}</h3>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Badge variant="outline" className="text-xs">
                      {plan.category}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      Plan {plan.planNumber}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  <div className="flex justify-between">
                    <span className="text-xs sm:text-sm text-muted-foreground">Min Sum Assured</span>
                    <span className="font-semibold text-primary text-xs sm:text-sm">{formatCurrency(plan.minSumAssured)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs sm:text-sm text-muted-foreground">Age</span>
                    <span className="font-semibold text-xs sm:text-sm">{plan.minAge}-{plan.maxAge} years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs sm:text-sm text-muted-foreground">Policy Term</span>
                    <span className="font-semibold text-xs sm:text-sm">{plan.policyTerm}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs sm:text-sm text-muted-foreground">Premium Term</span>
                    <span className="font-semibold text-xs sm:text-sm">{plan.premiumPayingTerm}</span>
                  </div>
                </div>

                <div className="mb-4 sm:mb-6">
                  <h4 className="font-medium mb-2 text-xs sm:text-sm">Key Benefits:</h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {plan.benefits.slice(0, 3).map((benefit, idx) => (
                      <li key={idx} className="flex items-center gap-1">
                        <span className="w-1 h-1 bg-primary rounded-full flex-shrink-0"></span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button 
                  className={`w-full text-xs sm:text-sm ${plan.isPopular ? 'bg-primary hover:bg-primary/90' : ''}`}
                  variant={plan.isPopular ? "default" : "outline"}
                  onClick={() => handleCalculatePremium(plan.name)}
                >
                  <Calculator className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                  प्रीमियम कैलकुलेट करें
                </Button>
              </Card>
            ))}
          </div>
        </div>

        {/* LIC Updates Section */}
        {licUpdates && (
          <div className="mb-12 sm:mb-16">
            <div className="text-center mb-6 sm:mb-8">
              <Badge variant="outline" className="mb-3 sm:mb-4 border-accent text-accent text-xs sm:text-sm">
                <AlertCircle className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                नवीनतम अपडेट
              </Badge>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">LIC की नवीनतम जानकारी</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <Card className="p-4 sm:p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <h4 className="font-semibold mb-3 sm:mb-4 text-primary text-sm sm:text-base">Plan Updates</h4>
                <ul className="space-y-2">
                  {licUpdates.planUpdates.map((update: string, index: number) => (
                    <li key={index} className="flex items-start gap-2 text-xs sm:text-sm">
                      <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>{update}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-4 sm:p-6 bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20">
                <h4 className="font-semibold mb-3 sm:mb-4 text-secondary text-sm sm:text-base">Important Notices</h4>
                <ul className="space-y-2">
                  {licUpdates.importantNotices.map((notice: string, index: number) => (
                    <li key={index} className="flex items-start gap-2 text-xs sm:text-sm">
                      <AlertCircle className="h-3 w-3 sm:h-4 sm:w-4 text-secondary mt-0.5 flex-shrink-0" />
                      <span>{notice}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        )}

        <div className="text-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-2xl mx-auto">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-sm sm:text-base"
              onClick={() => scrollToSection('premium-calculator')}
            >
              <Calculator className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
              प्रीमियम कैलकुलेटर
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-sm sm:text-base"
              onClick={() => scrollToSection('contact')}
            >
              निःशुल्क परामर्श बुक करें
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};