import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calculator, TrendingUp, Shield, PiggyBank } from "lucide-react";
import { calculatePremium, formatCurrency, activeLICPlans } from "@/services/licDataService";

export const LICPremiumCalculator = () => {
  const [age, setAge] = useState<number>(30);
  const [sumAssured, setSumAssured] = useState<number>(500000);
  const [term, setTerm] = useState<number>(20);
  const [selectedPlan, setSelectedPlan] = useState<string>("");
  const [calculation, setCalculation] = useState<any>(null);

  const handleCalculate = () => {
    if (!selectedPlan || !age || !sumAssured || !term) {
      return;
    }

    const plan = activeLICPlans.find(p => p.planNumber === selectedPlan);
    if (!plan) return;

    const result = calculatePremium(age, sumAssured, term, plan.category);
    setCalculation({ ...result, planName: plan.name, planCategory: plan.category });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const popularPlans = activeLICPlans.filter(plan => plan.isPopular);

  return (
    <section id="premium-calculator" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-primary/5 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <Badge variant="outline" className="mb-3 sm:mb-4 border-primary text-primary text-xs sm:text-sm">
            <Calculator className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
            Premium Calculator
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            LIC प्रीमियम कैलकुलेटर
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            अपनी आवश्यकताओं के अनुसार LIC प्लान का प्रीमियम कैलकुलेट करें। 
            सटीक गणना और तुरंत परिणाम प्राप्त करें।
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Calculator Form */}
            <Card className="p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">अपना प्रीमियम कैलकुलेट करें</h3>
              
              <div className="space-y-4 sm:space-y-6">
                <div>
                  <Label htmlFor="plan" className="text-sm sm:text-base font-semibold">LIC योजना चुनें</Label>
                  <Select value={selectedPlan} onValueChange={setSelectedPlan}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="योजना चुनें" />
                    </SelectTrigger>
                    <SelectContent>
                      {activeLICPlans.map((plan) => (
                        <SelectItem key={plan.planNumber} value={plan.planNumber}>
                          {plan.name} - Plan {plan.planNumber}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="age" className="text-sm sm:text-base font-semibold">आपकी उम्र</Label>
                  <Input
                    id="age"
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    placeholder="उम्र दर्ज करें"
                    min="18"
                    max="65"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label className="text-sm sm:text-base font-semibold">बीमा राशि (Sum Assured)</Label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2">
                    {[100000, 200000, 500000, 1000000, 2500000, 5000000].map((amount) => (
                      <Button
                        key={amount}
                        variant={sumAssured === amount ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSumAssured(amount)}
                        className="text-xs sm:text-sm"
                      >
                        {formatCurrency(amount)}
                      </Button>
                    ))}
                  </div>
                  <Input
                    type="number"
                    value={sumAssured}
                    onChange={(e) => setSumAssured(Number(e.target.value))}
                    placeholder="राशि दर्ज करें"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="term" className="text-sm sm:text-base font-semibold">पॉलिसी अवधि (वर्ष)</Label>
                  <Select value={term.toString()} onValueChange={(value) => setTerm(Number(value))}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="अवधि चुनें" />
                    </SelectTrigger>
                    <SelectContent>
                      {[10, 15, 20, 25, 30].map((years) => (
                        <SelectItem key={years} value={years.toString()}>
                          {years} वर्ष
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  onClick={handleCalculate}
                  className="w-full bg-primary hover:bg-primary/90 text-sm sm:text-base"
                  disabled={!selectedPlan || !age || !sumAssured || !term}
                >
                  <Calculator className="h-4 w-4 mr-2" />
                  प्रीमियम कैलकुलेट करें
                </Button>
              </div>
            </Card>

            {/* Results */}
            <div className="space-y-6 sm:space-y-8">
              {calculation && (
                <Card className="p-6 sm:p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                  <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-primary">प्रीमियम कैलकुलेशन परिणाम</h3>
                  
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex justify-between items-center p-3 sm:p-4 bg-background/50 rounded-lg">
                      <span className="text-sm sm:text-base">योजना:</span>
                      <span className="font-semibold text-sm sm:text-base">{calculation.planName}</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 sm:p-4 bg-background/50 rounded-lg">
                      <span className="text-sm sm:text-base">मासिक प्रीमियम:</span>
                      <span className="font-bold text-primary text-lg sm:text-xl">{formatCurrency(calculation.monthlyPremium)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 sm:p-4 bg-background/50 rounded-lg">
                      <span className="text-sm sm:text-base">वार्षिक प्रीमियम:</span>
                      <span className="font-bold text-secondary text-lg sm:text-xl">{formatCurrency(calculation.annualPremium)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 sm:p-4 bg-background/50 rounded-lg">
                      <span className="text-sm sm:text-base">कुल प्रीमियम:</span>
                      <span className="font-bold text-accent text-lg sm:text-xl">{formatCurrency(calculation.totalPremium)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 sm:p-4 bg-background/50 rounded-lg">
                      <span className="text-sm sm:text-base">मैच्योरिटी राशि:</span>
                      <span className="font-bold text-primary text-lg sm:text-xl">{formatCurrency(calculation.maturityAmount)}</span>
                    </div>
                  </div>

                  <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-primary/10 rounded-lg border border-primary/20">
                    <h4 className="font-semibold text-primary mb-2 text-sm sm:text-base">मुख्य लाभ:</h4>
                    <ul className="text-xs sm:text-sm text-muted-foreground space-y-1">
                      <li>• जीवन बीमा कवरेज: {formatCurrency(sumAssured)}</li>
                      <li>• गारंटीड रिटर्न्स</li>
                      <li>• टैक्स बेनिफिट्स</li>
                      <li>• लोन सुविधा उपलब्ध</li>
                    </ul>
                  </div>
                </Card>
              )}

              {/* Popular Plans */}
              <Card className="p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">लोकप्रिय योजनाएं</h3>
                <div className="space-y-3 sm:space-y-4">
                  {popularPlans.slice(0, 3).map((plan, index) => (
                    <div key={index} className="p-3 sm:p-4 bg-gradient-to-r from-secondary/5 to-secondary/10 rounded-lg border border-secondary/20">
                      <h4 className="font-semibold text-sm sm:text-base">{plan.name}</h4>
                      <p className="text-xs sm:text-sm text-muted-foreground">{plan.category}</p>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-xs sm:text-sm">Min Sum: {formatCurrency(plan.minSumAssured)}</span>
                        <Badge variant="outline" className="text-xs">Plan {plan.planNumber}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Contact CTA */}
              <Card className="p-6 sm:p-8 bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
                <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">विशेषज्ञ सलाह चाहिए?</h3>
                <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base">
                  हमारे LIC एजेंट से बात करें और सबसे अच्छी योजना चुनें।
                </p>
                <Button 
                  variant="outline" 
                  className="w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground text-sm sm:text-base"
                  onClick={() => window.location.href = 'tel:+918340177006'}
                >
                  तुरंत कॉल करें: +91 8340177006
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
