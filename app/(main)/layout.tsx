
import { Header } from "@/components/layout/Header";
import { MobileStickyFooter } from "@/components/layout/MobileStickyFooter";

export default function MainLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <Header />
            <main className="flex-1">
                {children}
            </main>
            <MobileStickyFooter />
        </>
    );
}
