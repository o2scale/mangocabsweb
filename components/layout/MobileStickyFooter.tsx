import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Search } from "lucide-react";

export function MobileStickyFooter() {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background p-4 md:hidden pb-safe">
            <div className="grid grid-cols-3 gap-2">
                <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/10">
                    <Search className="mr-2 h-4 w-4" />
                    Search
                </Button>
                <Button className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp
                </Button>
                <Button className="w-full">
                    <Phone className="mr-2 h-4 w-4" />
                    Call
                </Button>
            </div>
        </div>
    );
}
