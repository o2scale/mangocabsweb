import { Award, Star, ShieldCheck, UserCheck } from "lucide-react";

export function TrustBar() {
    const features = [
        { icon: Award, text: "20 Years Service" },
        { icon: Star, text: "4.8/5 Rated" },
        { icon: ShieldCheck, text: "No Surge Pricing" },
        { icon: UserCheck, text: "Verified Drivers" },
    ];

    return (
        <div className="bg-white py-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {features.map((feature, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center space-y-2">
                            <feature.icon className="h-6 w-6 text-primary" />
                            <span className="text-sm font-medium text-slate-700">
                                {feature.text}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
