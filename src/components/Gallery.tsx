import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, Image as ImageIcon, Star, Calendar, MapPin, Users } from "lucide-react";

// Sample data with working dummy images and videos
const poojaGallery = [
  {
    id: 1,
    type: "image",
    src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
    title: "विवाह संस्कार - राजेश & प्रिया",
    description: "गोपालगंज में संपन्न विवाह समारोह",
    category: "wedding",
    location: "गोपालगंज",
    
    date: "2024-01-15"
  },
  {
    id: 2,
    type: "video",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    videoSrc: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    title: "कत्था पाठ - रामायण",
    description: "सीवान में रामायण कत्था का आयोजन",
    category: "katha",
    location: "सीवान",
    date: "2024-02-10"
  },
  {
    id: 3,
    type: "image",
    src: "https://images.unsplash.com/photo-1604608672516-ab3c5d4c8d5c?w=400&h=300&fit=crop",
    title: "गृह प्रवेश पूजा",
    description: "नए घर में प्रवेश की शुभ पूजा",
    category: "housewarming",
    location: "बेतिया",
    date: "2024-01-28"
  },
  {
    id: 4,
    type: "image",
    src: "https://images.unsplash.com/photo-1544531586-fbb352083dd8?w=400&h=300&fit=crop",
    title: "दुर्गा पूजा समारोह",
    description: "सामुदायिक दुर्गा पूजा का आयोजन",
    category: "festival",
    location: "छपरा",
    date: "2023-10-15"
  },
  {
    id: 5,
    type: "video",
    src: "https://images.unsplash.com/photo-1583417267826-aebc4d1542e1?w=400&h=300&fit=crop",
    videoSrc: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    title: "यज्ञोपवीत संस्कार",
    description: "पारंपरिक जनेऊ संस्कार",
    category: "ceremony",
    location: "मोतिहारी",
    date: "2024-03-05"
  },
  {
    id: 6,
    type: "image",
    src: "https://images.unsplash.com/photo-1615671524827-c1fe3973b648?w=400&h=300&fit=crop",
    title: "लक्ष्मी पूजा",
    description: "दीवाली के अवसर पर लक्ष्मी पूजा",
    category: "festival",
    location: "गोपालगंज",
    date: "2023-11-12"
  },
  {
    id: 7,
    type: "image",
    src: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop",
    title: "गणेश चतुर्थी उत्सव",
    description: "गणेश जी की स्थापना और पूजा",
    category: "festival",
    location: "सीवान",
    date: "2023-09-19"
  },
  {
    id: 8,
    type: "video",
    src: "https://images.unsplash.com/photo-1578403881967-084f9885be74?w=400&h=300&fit=crop",
    videoSrc: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    title: "सत्यनारायण कत्था",
    description: "पूर्णिमा पर सत्यनारायण भगवान की कथा",
    category: "katha",
    location: "गोपालगंज",
    date: "2024-02-24"
  },
  {
    id: 9,
    type: "image",
    src: "https://images.unsplash.com/photo-1604608672637-e48ba27e7846?w=400&h=300&fit=crop",
    title: "मुंडन संस्कार",
    description: "बच्चे का पहला मुंडन संस्कार",
    category: "ceremony",
    location: "बेतिया",
    date: "2024-01-20"
  },
  {
    id: 10,
    type: "image",
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
    title: "होली महोत्सव",
    description: "रंगों का त्योहार होली मनाना",
    category: "festival",
    location: "छपरा",
    date: "2024-03-25"
  }
];

const licGallery = [
  {
    id: 1,
    type: "image",
    src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=300&fit=crop",
    title: "खुश ग्राहक - श्याम सुंदर जी",
    description: "जीवन श्री योजना से संतुष्ट ग्राहक",
    category: "customer",
    location: "गोपालगंज",
    date: "2024-02-20",
    plan: "जीवन श्री",
    amount: "₹10,00,000"
  },
  {
    id: 2,
    type: "video",
    src: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400&h=300&fit=crop",
    videoSrc: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    title: "ग्राहक प्रशंसापत्र - सुनीता देवी",
    description: "LIC की सेवा के बारे में प्रतिक्रिया",
    category: "testimonial",
    location: "सीवान",
    date: "2024-01-18",
    plan: "आधार शिला",
    amount: "₹5,00,000"
  },
  {
    id: 3,
    type: "image",
    src: "https://images.unsplash.com/photo-1594736797933-d0c65d2e8b19?w=400&h=300&fit=crop",
    title: "नई पॉलिसी - राजू कुमार",
    description: "न्यू जीवन आनंद योजना में निवेश",
    category: "newpolicy",
    location: "बेतिया",
    date: "2024-03-10",
    plan: "न्यू जीवन आनंद",
    amount: "₹15,00,000"
  },
  {
    id: 4,
    type: "image",
    src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=300&fit=crop",
    title: "पारिवारिक बीमा - अजय सिंह",
    description: "पूरे परिवार के लिए बीमा कवरेज",
    category: "family",
    location: "छपरा",
    date: "2024-02-28",
    plan: "आधार शिला",
    amount: "₹20,00,000"
  },
  {
    id: 5,
    type: "video",
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
    videoSrc: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    title: "मैच्योरिटी राशि प्राप्ति",
    description: "15 साल बाद मैच्योरिटी राशि मिलने की खुशी",
    category: "maturity",
    location: "गोपालगंज",
    date: "2024-01-25",
    plan: "एंडोमेंट प्लान",
    amount: "₹8,50,000"
  },
  {
    id: 6,
    type: "image",
    src: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400&h=300&fit=crop",
    title: "युवा योजना - प्रिया शर्मा",
    description: "युवाओं के लिए विशेष बीमा योजना",
    category: "youth",
    location: "मोतिहारी",
    date: "2024-03-15",
    plan: "न्यू चिल्ड्रन मनी बैक",
    amount: "₹7,00,000"
  },
  {
    id: 7,
    type: "image",
    src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=300&fit=crop",
    title: "सेवानिवृत्ति योजना - हरी प्रसाद",
    description: "60 की उम्र के बाद मासिक पेंशन",
    category: "pension",
    location: "सीवान",
    date: "2024-02-15",
    plan: "जीवन अक्षय",
    amount: "₹25,00,000"
  },
  {
    id: 8,
    type: "video",
    src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop",
    videoSrc: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    title: "LIC से जुड़ने का अनुभव",
    description: "ग्राहक अनुराधा जी का अनुभव",
    category: "testimonial",
    location: "गोपालगंज",
    date: "2024-03-01",
    plan: "जीवन उत्सव",
    amount: "₹12,00,000"
  },
  {
    id: 9,
    type: "image",
    src: "https://images.unsplash.com/photo-1664575602276-acd073f104c1?w=400&h=300&fit=crop",
    title: "बच्चों की शिक्षा योजना",
    description: "बेटी की उच्च शिक्षा के लिए निवेश",
    category: "education",
    location: "बेतिया",
    date: "2024-01-10",
    plan: "न्यू चिल्ड्रन मनी बैक",
    amount: "₹6,00,000"
  },
  {
    id: 10,
    type: "image",
    src: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=300&fit=crop",
    title: "सफल व्यापारी - अनिल गुप्ता",
    description: "व्यापार के लिए LIC की मदद",
    category: "business",
    location: "छपरा",
    date: "2024-02-05",
    plan: "जीवन लाभ",
    amount: "₹30,00,000"
  }
];

const categories = {
  pooja: [
    { id: "all", name: "सभी", count: poojaGallery.length },
    { id: "wedding", name: "विवाह", count: poojaGallery.filter(item => item.category === "wedding").length },
    { id: "katha", name: "कत्था", count: poojaGallery.filter(item => item.category === "katha").length },
    { id: "festival", name: "त्योहार", count: poojaGallery.filter(item => item.category === "festival").length },
    { id: "ceremony", name: "संस्कार", count: poojaGallery.filter(item => item.category === "ceremony").length }
  ],
  lic: [
    { id: "all", name: "सभी", count: licGallery.length },
    { id: "customer", name: "ग्राहक", count: licGallery.filter(item => item.category === "customer").length },
    { id: "testimonial", name: "प्रशंसापत्र", count: licGallery.filter(item => item.category === "testimonial").length },
    { id: "newpolicy", name: "नई पॉलिसी", count: licGallery.filter(item => item.category === "newpolicy").length },
    { id: "family", name: "पारिवारिक", count: licGallery.filter(item => item.category === "family").length }
  ]
};

export const Gallery = () => {
  const [selectedTab, setSelectedTab] = useState("pooja");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<any>(null);

  const filteredPoojaGallery = selectedCategory === "all" 
    ? poojaGallery 
    : poojaGallery.filter(item => item.category === selectedCategory);

  const filteredLicGallery = selectedCategory === "all" 
    ? licGallery 
    : licGallery.filter(item => item.category === selectedCategory);

  const currentGallery = selectedTab === "pooja" ? filteredPoojaGallery : filteredLicGallery;
  const currentCategories = selectedTab === "pooja" ? categories.pooja : categories.lic;

  return (
    <section id="gallery" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-accent/5 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <Badge variant="outline" className="mb-3 sm:mb-4 border-accent text-accent text-xs sm:text-sm">
            <ImageIcon className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
            Photo & Video Gallery
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            हमारी सेवाओं की झलकियां
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            पूजा-पाठ के पवित्र क्षणों और संतुष्ट LIC ग्राहकों की खुशियों को देखें। 
            हमारे कार्यों की वास्तविक तस्वीरें और वीडियो।
          </p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="pooja" className="text-sm sm:text-base">
              🕉️ पूजा पाठ
            </TabsTrigger>
            <TabsTrigger value="lic" className="text-sm sm:text-base">
              🛡️ LIC ग्राहक
            </TabsTrigger>
          </TabsList>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8 sm:mb-12">
            {currentCategories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="text-xs sm:text-sm"
              >
                {category.name}
                <Badge variant="secondary" className="ml-2 text-xs">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>

          <TabsContent value="pooja" className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {filteredPoojaGallery.map((item) => (
                <Card key={item.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <Dialog>
                    <DialogTrigger asChild>
                      <div className="relative cursor-pointer">
                        <div className="aspect-square overflow-hidden">
                          <img 
                            src={item.src} 
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            loading="lazy"
                          />
                        </div>
                        
                        {item.type === "video" && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                            <div className="bg-primary/90 rounded-full p-3 sm:p-4">
                              <Play className="h-6 w-6 sm:h-8 sm:w-8 text-white fill-white" />
                            </div>
                          </div>
                        )}
                        
                        <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
                          <Badge className="bg-secondary text-secondary-foreground text-xs">
                            {item.type === "video" ? "Video" : "Photo"}
                          </Badge>
                        </div>
                      </div>
                    </DialogTrigger>
                    
                    <DialogContent className="max-w-4xl w-full mx-4">
                      <div className="space-y-4">
                        {item.type === "video" ? (
                          <video 
                            controls 
                            className="w-full h-auto rounded-lg"
                            poster={item.src}
                          >
                            <source src={(item as any).videoSrc} type="video/mp4" />
                            Your browser does not support the video tag.
                          </video>
                        ) : (
                          <img 
                            src={item.src} 
                            alt={item.title}
                            className="w-full h-auto rounded-lg"
                          />
                        )}
                        
                        <div className="space-y-2">
                          <h3 className="text-xl font-bold">{item.title}</h3>
                          <p className="text-muted-foreground">{item.description}</p>
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {item.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(item.date).toLocaleDateString('hi-IN')}
                            </div>
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  
                  <div className="p-3 sm:p-4">
                    <h3 className="font-semibold mb-1 text-sm sm:text-base line-clamp-2">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mb-2 line-clamp-2">{item.description}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {item.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(item.date).toLocaleDateString('hi-IN')}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="lic" className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {filteredLicGallery.map((item) => (
                <Card key={item.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <Dialog>
                    <DialogTrigger asChild>
                      <div className="relative cursor-pointer">
                        <div className="aspect-square overflow-hidden">
                          <img 
                            src={item.src} 
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            loading="lazy"
                          />
                        </div>
                        
                        {item.type === "video" && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                            <div className="bg-primary/90 rounded-full p-3 sm:p-4">
                              <Play className="h-6 w-6 sm:h-8 sm:w-8 text-white fill-white" />
                            </div>
                          </div>
                        )}
                        
                        <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
                          <Badge className="bg-primary text-primary-foreground text-xs">
                            {item.type === "video" ? "Video" : "Photo"}
                          </Badge>
                        </div>
                        
                        <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
                          <Badge variant="outline" className="bg-background/90 text-xs">
                            {(item as any).amount}
                          </Badge>
                        </div>
                      </div>
                    </DialogTrigger>
                    
                    <DialogContent className="max-w-4xl w-full mx-4">
                      <div className="space-y-4">
                        {item.type === "video" ? (
                          <video 
                            controls 
                            className="w-full h-auto rounded-lg"
                            poster={item.src}
                          >
                            <source src={(item as any).videoSrc} type="video/mp4" />
                            Your browser does not support the video tag.
                          </video>
                        ) : (
                          <img 
                            src={item.src} 
                            alt={item.title}
                            className="w-full h-auto rounded-lg"
                          />
                        )}
                        
                        <div className="space-y-2">
                          <h3 className="text-xl font-bold">{item.title}</h3>
                          <p className="text-muted-foreground">{item.description}</p>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="font-semibold">योजना: </span>
                              {(item as any).plan}
                            </div>
                            <div>
                              <span className="font-semibold">राशि: </span>
                              {(item as any).amount}
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {item.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(item.date).toLocaleDateString('hi-IN')}
                            </div>
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  
                  <div className="p-3 sm:p-4">
                    <h3 className="font-semibold mb-1 text-sm sm:text-base line-clamp-2">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mb-2 line-clamp-2">{item.description}</p>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <Badge variant="outline" className="text-xs">
                        {(item as any).plan}
                      </Badge>
                      <span className="font-semibold text-primary">
                        {(item as any).amount}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {item.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(item.date).toLocaleDateString('hi-IN')}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Stats Section */}
        <div className="mt-12 sm:mt-16">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            <Card className="p-4 sm:p-6 text-center bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
              <div className="text-2xl sm:text-3xl font-bold text-secondary mb-2">{poojaGallery.length}+</div>
              <div className="text-xs sm:text-sm text-muted-foreground">पूजा पाठ फोटो</div>
            </Card>
            
            <Card className="p-4 sm:p-6 text-center bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">{licGallery.length}+</div>
              <div className="text-xs sm:text-sm text-muted-foreground">LIC ग्राहक फोटो</div>
            </Card>
            
            <Card className="p-4 sm:p-6 text-center bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
              <div className="text-2xl sm:text-3xl font-bold text-accent mb-2">
                {[...poojaGallery, ...licGallery].filter(item => item.type === "video").length}+
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">वीडियो प्रशंसापत्र</div>
            </Card>
            
            <Card className="p-4 sm:p-6 text-center bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
              <div className="text-2xl sm:text-3xl font-bold text-secondary mb-2">100%</div>
              <div className="text-xs sm:text-sm text-muted-foreground">संतुष्ट ग्राहक</div>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12 sm:mt-16">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl p-6 sm:p-8 border border-primary/20">
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">आपका अनुभव भी साझा करें</h3>
            <p className="text-muted-foreground mb-6 sm:mb-8 text-sm sm:text-base">
              हमारी सेवाओं का लाभ उठाने के बाद अपना अनुभव और फोटो हमारे साथ साझा करें
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Button 
                className="bg-primary hover:bg-primary/90 text-sm sm:text-base"
                onClick={() => window.location.href = 'tel:+918340177006'}
              >
                <Users className="h-4 w-4 mr-2" />
                अपना फोटो भेजें
              </Button>
              <Button 
                variant="outline" 
                className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground text-sm sm:text-base"
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                संपर्क करें
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
