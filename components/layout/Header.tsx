import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, Phone } from "lucide-react";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetTitle,
} from "@/components/ui/sheet";

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-14 items-center justify-between px-4 md:px-6">
                <Link href="/" className="mr-6 flex items-center space-x-2">
                    <span className="text-xl font-bold text-primary">Mango Cabs</span>
                </Link>
                <div className="hidden md:flex md:items-center md:gap-4">
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                        <Phone className="mr-2 h-4 w-4" />
                        Call Now
                    </Button>
                </div>
                <div className="flex items-center md:hidden">
                    {/* Mobile Call Button (Optional in header if sticky footer exists, but good to have) */}
                    <a href="tel:+919999999999" className="mr-4">
                        <Phone className="h-5 w-5 text-primary" />
                    </a>
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="-mr-2">
                                <Menu className="h-6 w-6" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right">
                            <SheetTitle className="text-left text-lg font-bold text-primary">Menu</SheetTitle>
                            <nav className="flex flex-col gap-4 mt-4">
                                <Link href="/" className="text-lg font-medium">Home</Link>
                                <Link href="/about" className="text-lg font-medium">About Us</Link>
                                <Link href="/services" className="text-lg font-medium">Services</Link>
                                <Link href="/contact" className="text-lg font-medium">Contact</Link>
                            </nav>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
