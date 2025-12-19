import { Card, CardContent } from "@/components/ui/card";
import { Quote, Star, CheckCircle2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Testimonials() {
    const reviews = [
        {
            name: "Rahul Nair",
            role: "Bangalore",
            text: "Booked a cab from Trivandrum Airport to Varkala. Driver was waiting with a placard. Super smooth ride!",
            rating: 5,
        },
        {
            name: "Sneha P.",
            role: "Technopark",
            text: "Use them daily for office commute. Clean cars and very polite drivers. Highly recommended.",
            rating: 5,
        },
        {
            name: "David Smith",
            role: "UK Tourist",
            text: "The driver acted as a guide too! Showed us amazing spots in Munnar. Fair pricing, no haggling.",
            rating: 5,
        },
        {
            name: "Anjali K.",
            role: "Trivandrum",
            text: "Reliable service for late night airport drops. Felt very safe travelling alone at 2 AM.",
            rating: 5,
        },
    ];

    return (
        <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl md:text-3xl font-display font-bold text-center mb-10">
                    Loved by Travellers
                </h2>

                <div className="flex overflow-x-auto pb-8 gap-6 snap-x snap-mandatory scrollbar-hide px-4 -mx-4 md:mx-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible">
                    {reviews.map((review, idx) => (
                        <Card key={idx} className="min-w-[280px] snap-center bg-background relative border-0 shadow-sm">
                            <CardContent className="p-6 pt-10 relative">
                                <Quote className="absolute top-4 left-4 h-8 w-8 text-primary/20 rotate-180" />
                                <div className="flex gap-1 mb-4">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                                    ))}
                                </div>
                                <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
                                    &quot;{review.text}&quot;
                                </p>
                                <div className="flex items-center gap-3 mt-auto">
                                    <Avatar className="h-10 w-10 border">
                                        <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${review.name}`} />
                                        <AvatarFallback>{review.name[0]}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="text-sm font-bold flex items-center gap-1">
                                            {review.name}
                                            <CheckCircle2 className="h-3 w-3 text-blue-500" />
                                        </p>
                                        <p className="text-xs text-muted-foreground">{review.role}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
