import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Award, Trophy, Star, Users, Calendar, MessageCircle } from "lucide-react";

export const ProfileSection = () => {
  const achievements = [
    {
      title: "LIC प्रतिष्ठित एजेंट 2023",
      description: "गोपालगंज क्षेत्र में उत्कृष्ट बिक्री प्रदर्शन",
      icon: Trophy,
      date: "2023",
      type: "professional",
      color: "primary"
    },
    {
      title: "सेवा श्रेष्ठता पुरस्कार",
      description: "ग्राहक संतुष्टि में असाधारण योगदान के लिए सम्मान",
      icon: Award,
      date: "2022",
      type: "service",
      color: "secondary"
    },
    {
      title: "समुदायिक नेतृत्व",
      description: "500+ धार्मिक संस्कार पारंपरिक उत्कृष्टता के साथ",
      icon: Users,
      date: "2024",
      type: "community",
      color: "accent"
    },
    {
      title: "उच्च रेटिंग उपलब्धि",
      description: "200+ संतुष्ट ग्राहकों से 4.9+ स्टार रेटिंग",
      icon: Star,
      date: "2024",
      type: "rating",
      color: "primary"
    }
  ];

  const certifications = [
    "LIC प्रमाणित एजेंट - सक्रिय लाइसेंस",
    "वाराणसी से संस्कृत शिक्षा",
    "धार्मिक संस्कार विशेषज्ञ",
    "बीमा सलाहकार प्रमाणन"
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-background via-primary/5 to-secondary/5">
      <div className="container mx-auto px-4">
        {/* Profile Header */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start mb-12 sm:mb-16">
            {/* Profile Image and Basic Info */}
            <div className="lg:col-span-1">
              <Card className="p-6 sm:p-8 text-center bg-gradient-to-br from-card to-card/50 border-primary/20 shadow-2xl">
                <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-4 sm:mb-6 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border-4 border-primary/30 flex items-center justify-center overflow-hidden">
                  <div className="text-4xl sm:text-6xl">👤</div>
                </div>
                
                <h2 className="text-xl sm:text-2xl font-bold mb-2">अवध किशोर तिवारी</h2>
                <div className="text-base sm:text-lg text-primary font-semibold mb-3 sm:mb-4">
                  पंडित जी & LIC एजेंट
                </div>
                
                <div className="space-y-2 mb-4 sm:mb-6">
                  <Badge variant="outline" className="border-primary text-primary text-xs sm:text-sm">
                    10+ वर्ष पंडिताई अनुभव
                  </Badge>
                  <Badge variant="outline" className="border-secondary text-secondary text-xs sm:text-sm">
                    3+ वर्ष LIC अनुभव
                  </Badge>
                  <Badge variant="outline" className="border-accent text-accent text-xs sm:text-sm">
                    वाराणसी संस्कृत शिक्षा
                  </Badge>
                </div>

                <div className="flex items-center justify-center gap-1 mb-4 sm:mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="ml-2 text-xs sm:text-sm text-muted-foreground">4.9/5 (200+ reviews)</span>
                </div>

                <div className="space-y-3">
                  <Button 
                    className="w-full bg-primary hover:bg-primary/90 text-xs sm:text-sm"
                    onClick={() => scrollToSection('contact')}
                  >
                    <MessageCircle className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                    संपर्क करें
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground text-xs sm:text-sm"
                    onClick={() => scrollToSection('appointment')}
                  >
                    <Calendar className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                    अपॉइंटमेंट बुक करें
                  </Button>
                </div>
              </Card>
            </div>

            {/* Professional Details */}
            <div className="lg:col-span-2 space-y-6 sm:space-y-8">
              <Card className="p-4 sm:p-6 lg:p-8 bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-3">
                  <Award className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                  व्यावसायिक विवरण
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <h4 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3 text-primary">धार्मिक सेवाएं</h4>
                    <ul className="space-y-1 sm:space-y-2 text-muted-foreground text-sm sm:text-base">
                      <li>• विवाह संस्कार और रीति-रिवाज</li>
                      <li>• कत्था पाठ और धार्मिक कथाएं</li>
                      <li>• गृह प्रवेश और वास्तु शांति</li>
                      <li>• त्योहारी पूजा और अनुष्ठान</li>
                      <li>• जन्मदिन और विशेष अवसर</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3 text-secondary">LIC बीमा सेवाएं</h4>
                    <ul className="space-y-1 sm:space-y-2 text-muted-foreground text-sm sm:text-base">
                      <li>• जीवन बीमा योजनाएं</li>
                      <li>• पेंशन और रिटायरमेंट प्लान</li>
                      <li>• बच्चों की शिक्षा योजना</li>
                      <li>• निवेश और बचत योजनाएं</li>
                      <li>• प्रीमियम कैलकुलेशन और सलाह</li>
                    </ul>
                  </div>
                </div>
              </Card>

              {/* Certifications */}
              <Card className="p-4 sm:p-6 bg-gradient-to-r from-secondary/5 to-secondary/10 border-secondary/20">
                <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4 text-secondary">प्रमाणन और योग्यता</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                  {certifications.map((cert, index) => (
                    <div key={index} className="flex items-center gap-2 text-xs sm:text-sm">
                      <div className="w-2 h-2 bg-secondary rounded-full flex-shrink-0"></div>
                      {cert}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>

          {/* Achievements Section */}
          <div className="mb-12 sm:mb-16">
            <div className="text-center mb-8 sm:mb-12">
              <h3 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4">उपलब्धियां और सम्मान</h3>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
                वर्षों की मेहनत और समर्पण का परिणाम - ग्राहकों का भरोसा और सम्मान
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <Card 
                    key={index} 
                    className={`p-4 sm:p-6 text-center transition-all duration-300 hover:shadow-xl hover:scale-105 bg-gradient-to-br from-${achievement.color}/5 to-${achievement.color}/10 border-${achievement.color}/20`}
                  >
                    <div className={`w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-full bg-${achievement.color}/10 border-2 border-${achievement.color}/20 flex items-center justify-center`}>
                      <IconComponent className={`h-6 w-6 sm:h-8 sm:w-8 text-${achievement.color}`} />
                    </div>
                    
                    <h4 className="font-semibold mb-2 text-sm sm:text-base">{achievement.title}</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3">{achievement.description}</p>
                    <Badge variant="outline" className={`border-${achievement.color} text-${achievement.color} text-xs`}>
                      {achievement.date}
                    </Badge>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Service Statistics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            <Card className="p-4 sm:p-6 text-center bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-muted-foreground">संस्कार संपन्न</div>
            </Card>
            
            <Card className="p-4 sm:p-6 text-center bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
              <div className="text-3xl font-bold text-secondary mb-2">200+</div>
              <div className="text-sm text-muted-foreground">संतुष्ट ग्राहक</div>
            </Card>
            
            <Card className="p-4 sm:p-6 text-center bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
              <div className="text-3xl font-bold text-accent mb-2">200</div>
              <div className="text-sm text-muted-foreground">किमी सेवा क्षेत्र</div>
            </Card>
            
            <Card className="p-4 sm:p-6 text-center bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <div className="text-3xl font-bold text-primary mb-2">13+</div>
              <div className="text-sm text-muted-foreground">वर्ष कुल अनुभव</div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
