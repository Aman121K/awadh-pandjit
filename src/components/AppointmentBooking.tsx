import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { Calendar as CalendarIcon, Clock, MapPin, Phone, Star, CheckCircle } from "lucide-react";
import { format } from "date-fns";

export const AppointmentBooking = () => {
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    message: ""
  });

  // Available time slots
  const timeSlots = [
    "06:00 AM", "07:00 AM", "08:00 AM", "09:00 AM", "10:00 AM",
    "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM",
    "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM"
  ];

  const services = [
    { 
      id: "wedding", 
      name: "विवाह संस्कार", 
      duration: "4-6 hours", 
      price: "₹5,000 - ₹15,000",
      popular: true 
    },
    { 
      id: "katha", 
      name: "कत्था पाठ", 
      duration: "2-3 hours", 
      price: "₹1,500 - ₹3,000",
      popular: true 
    },
    { 
      id: "housewarming", 
      name: "गृह प्रवेश पूजा", 
      duration: "2-3 hours", 
      price: "₹2,000 - ₹5,000",
      popular: false 
    },
    { 
      id: "festival", 
      name: "त्योहारी पूजा", 
      duration: "1-4 hours", 
      price: "₹1,000 - ₹4,000",
      popular: true 
    },
    { 
      id: "ceremony", 
      name: "संस्कार विधि", 
      duration: "2-4 hours", 
      price: "₹2,500 - ₹7,000",
      popular: false 
    },
    { 
      id: "lic", 
      name: "LIC बीमा सलाह", 
      duration: "1-2 hours", 
      price: "निःशुल्क सलाह",
      popular: true 
    }
  ];

  const handleBooking = () => {
    if (!selectedDate || !selectedTime || !selectedService || !formData.name || !formData.phone) {
      toast({
        title: "कृपया सभी आवश्यक जानकारी भरें",
        description: "दिनांक, समय, सेवा, नाम और फोन नंबर आवश्यक है।",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "अपॉइंटमेंट बुक हो गया!",
      description: `आपका अपॉइंटमेंट ${format(selectedDate, "dd/MM/yyyy")} को ${selectedTime} बजे बुक हो गया है। हम जल्दी ही आपसे संपर्क करेंगे।`,
    });

    // Reset form
    setSelectedDate(undefined);
    setSelectedTime("");
    setSelectedService("");
    setFormData({ name: "", phone: "", email: "", location: "", message: "" });
    setIsDialogOpen(false);
  };

  // Disable past dates and Sundays (if preferred)
  const isDateDisabled = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const selectedServiceDetails = services.find(s => s.id === selectedService);

  return (
    <section id="appointment" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-background to-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <Badge variant="outline" className="mb-3 sm:mb-4 border-primary text-primary text-xs sm:text-sm">
            Book Appointment
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            अपॉइंटमेंट बुक करें
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            अपनी सुविधा के अनुसार दिनांक और समय चुनें। 
            हम आपकी आवश्यकताओं के अनुसार सर्वोत्तम सेवा प्रदान करेंगे।
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Service Selection */}
            <div>
              <Card className="p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-3">
                  <Star className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                  सेवा चुनें
                </h3>
                
                <div className="grid gap-3 sm:gap-4">
                  {services.map((service) => (
                    <Card 
                      key={service.id}
                      className={`p-3 sm:p-4 cursor-pointer transition-all duration-300 hover:shadow-lg ${
                        selectedService === service.id 
                          ? 'border-primary shadow-lg bg-primary/5' 
                          : 'hover:border-primary/50'
                      }`}
                      onClick={() => setSelectedService(service.id)}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1 sm:mb-2">
                            <h4 className="font-semibold text-sm sm:text-base">{service.name}</h4>
                            {service.popular && (
                              <Badge variant="secondary" className="text-xs">
                                लोकप्रिय
                              </Badge>
                            )}
                          </div>
                          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                              {service.duration}
                            </div>
                            <div className="font-semibold text-primary">
                              {service.price}
                            </div>
                          </div>
                        </div>
                        {selectedService === service.id && (
                          <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              </Card>

              {/* Service Details */}
              {selectedServiceDetails && (
                <Card className="p-4 sm:p-6 bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
                  <h4 className="font-semibold mb-2 sm:mb-3 text-sm sm:text-base">चुनी गई सेवा का विवरण:</h4>
                  <div className="space-y-1 sm:space-y-2">
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span>सेवा:</span>
                      <span className="font-semibold">{selectedServiceDetails.name}</span>
                    </div>
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span>अवधि:</span>
                      <span>{selectedServiceDetails.duration}</span>
                    </div>
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span>शुल्क:</span>
                      <span className="font-semibold text-primary">{selectedServiceDetails.price}</span>
                    </div>
                  </div>
                </Card>
              )}
            </div>

            {/* Calendar and Booking */}
            <div>
              <Card className="p-4 sm:p-6 lg:p-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-3">
                  <CalendarIcon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                  दिनांक और समय चुनें
                </h3>

                {/* Calendar */}
                <div className="mb-4 sm:mb-6">
                  <Label className="text-sm sm:text-base font-semibold mb-2 sm:mb-3 block">दिनांक चुनें:</Label>
                  <div className="flex justify-center">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={isDateDisabled}
                      className="rounded-lg border border-primary/20"
                    />
                  </div>
                </div>

                {/* Time Selection */}
                {selectedDate && (
                  <div className="mb-4 sm:mb-6">
                    <Label className="text-sm sm:text-base font-semibold mb-2 sm:mb-3 block">समय चुनें:</Label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {timeSlots.map((time) => (
                        <Button
                          key={time}
                          variant={selectedTime === time ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedTime(time)}
                          className={`${selectedTime === time ? "bg-primary" : ""} text-xs sm:text-sm`}
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Booking Summary */}
                {selectedDate && selectedTime && selectedService && (
                  <Card className="p-3 sm:p-4 bg-secondary/5 border-secondary/20 mb-4 sm:mb-6">
                    <h4 className="font-semibold mb-2 sm:mb-3 text-secondary text-sm sm:text-base">बुकिंग का सारांश:</h4>
                    <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
                      <div className="flex items-center justify-between">
                        <span>दिनांक:</span>
                        <span className="font-semibold">{format(selectedDate, "dd MMMM yyyy")}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>समय:</span>
                        <span className="font-semibold">{selectedTime}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>सेवा:</span>
                        <span className="font-semibold">{selectedServiceDetails?.name}</span>
                      </div>
                    </div>
                  </Card>
                )}

                {/* Book Now Button */}
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button 
                      className="w-full bg-primary hover:bg-primary/90 text-sm sm:text-base"
                      disabled={!selectedDate || !selectedTime || !selectedService}
                    >
                      <CalendarIcon className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                      अब बुक करें
                    </Button>
                  </DialogTrigger>
                  
                  <DialogContent className="max-w-md mx-4">
                    <DialogHeader>
                      <DialogTitle className="text-base sm:text-lg">संपर्क विवरण भरें</DialogTitle>
                      <DialogDescription className="text-sm sm:text-base">
                        अपॉइंटमेंट कन्फर्म करने के लिए अपनी जानकारी भरें
                      </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-3 sm:space-y-4">
                      <div>
                        <Label htmlFor="booking-name" className="text-sm sm:text-base">नाम *</Label>
                        <Input
                          id="booking-name"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          placeholder="आपका पूरा नाम"
                          required
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="booking-phone" className="text-sm sm:text-base">फोन नंबर *</Label>
                        <Input
                          id="booking-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          placeholder="+91 9876543210"
                          required
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="booking-email" className="text-sm sm:text-base">ईमेल</Label>
                        <Input
                          id="booking-email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          placeholder="your.email@gmail.com"
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="booking-location" className="text-sm sm:text-base">स्थान *</Label>
                        <Input
                          id="booking-location"
                          value={formData.location}
                          onChange={(e) => setFormData({...formData, location: e.target.value})}
                          placeholder="पूरा पता या गांव/शहर का नाम"
                          required
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="booking-message" className="text-sm sm:text-base">विशेष निर्देश</Label>
                        <Textarea
                          id="booking-message"
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                          placeholder="कोई विशेष आवश्यकताएं या निर्देश..."
                          className="min-h-[60px] sm:min-h-[80px] mt-1"
                        />
                      </div>

                      <Button 
                        onClick={handleBooking}
                        className="w-full bg-primary hover:bg-primary/90 text-sm sm:text-base"
                      >
                        अपॉइंटमेंट कन्फर्म करें
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </Card>

              {/* Contact Info for Emergency */}
              <Card className="p-4 sm:p-6 bg-gradient-to-r from-secondary/10 to-secondary/5 border-secondary/20">
                <h4 className="font-semibold mb-3 sm:mb-4 text-secondary text-sm sm:text-base">तत्काल सेवा के लिए:</h4>
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-secondary flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-sm sm:text-base">+91 8340177006</div>
                      <div className="text-xs sm:text-sm text-muted-foreground">24/7 उपलब्ध</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-3">
                    <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-secondary mt-1 flex-shrink-0" />
                    <div className="text-xs sm:text-sm">
                      ग्राम मकसूदपुर, ससमुसा, गोपालगंज (बिहार)
                    </div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full mt-3 sm:mt-4 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground text-sm sm:text-base"
                  onClick={() => window.location.href = 'tel:+918340177006'}
                >
                  <Phone className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                  तुरंत कॉल करें
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
