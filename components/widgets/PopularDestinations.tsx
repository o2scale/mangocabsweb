import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const DESTS = [
    { name: "Varkala Cliff", image: "/images/destinations/varkala.png", price: "From ₹1,800" },
    { name: "Kovalam", image: "/images/destinations/kovalam.png", price: "From ₹600" },
    { name: "Munnar Hills", image: "/images/destinations/munnar.png", price: "From ₹4,500" },
    { name: "Sabarimala", image: "/images/destinations/munnar.png", price: "From ₹3,800" }, // Fallback image for now
];

export function PopularDestinations() {
    return (
        <section className="py-16 bg-zinc-50">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-display font-semibold mb-8 text-slate-900">
                    Explore Kerala
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {DESTS.map((dest, idx) => (
                        <Card key={idx} className="group overflow-hidden border border-zinc-200 shadow-sm hover:shadow-md transition-all">
                            <div className="relative aspect-[4/3]">
                                <Image
                                    src={dest.image}
                                    alt={dest.name}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <CardContent className="p-4 flex items-center justify-between">
                                <h3 className="font-semibold text-slate-900">{dest.name}</h3>
                                <Badge className="bg-orange-100 hover:bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full border-0 font-medium">
                                    {dest.price}
                                </Badge>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
