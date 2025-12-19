"use client";

import Image from "next/image";

export function KeralaSkyline() {
    return (
        <section className="relative w-full overflow-hidden mt-12">
            {/* Minimal implementation to verify clean slate */}
            <div className="relative w-full h-[300px] md:h-[400px]">
                <Image
                    src="/images/kerala_skyline_final_cropp.png"
                    alt="Kerala Skyline"
                    fill
                    className="object-cover object-bottom"
                    priority
                />
            </div>
        </section>
    );
}
