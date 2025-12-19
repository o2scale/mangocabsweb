import { Map, Car, UserCheck } from "lucide-react";

export function HowItWorks() {
    const steps = [
        { icon: Map, title: "Search Route", desc: "Enter pickup & drop details." },
        { icon: Car, title: "Choose Car", desc: "Select from Hatchback, Sedan, or SUV." },
        { icon: UserCheck, title: "Driver Arrives", desc: "Get instant driver details via WhatsApp." },
    ];

    return (
        <section className="py-16 bg-zinc-50">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl md:text-3xl font-display font-semibold text-center mb-12 text-slate-900">
                    Hassle-Free Booking Process
                </h2>

                <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12 relative">
                    {/* Arrow/Line connector */}
                    <div className="absolute top-8 left-[20%] right-[20%] h-px border-t border-dashed border-slate-200 hidden md:block" />

                    {steps.map((step, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center relative z-10">
                            <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4">
                                <step.icon className="h-6 w-6 text-slate-700" />
                            </div>
                            <p className="text-sm font-medium text-slate-600 max-w-[150px]">
                                {step.title}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
