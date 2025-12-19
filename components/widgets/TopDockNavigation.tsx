"use client";

import { Home, Map, MessageCircle, User } from "lucide-react";
import Link from "next/link";
import { Dock, DockIcon, DockItem, DockLabel } from "@/components/ui/dock";

const NAV_ITEMS = [
    {
        title: 'Home',
        icon: <Home className='h-full w-full text-neutral-600 dark:text-neutral-300' />,
        href: '/',
    },
    {
        title: 'My Trips',
        icon: <Map className='h-full w-full text-neutral-600 dark:text-neutral-300' />,
        href: '/trips',
    },
    {
        title: 'Support',
        icon: <MessageCircle className='h-full w-full text-neutral-600 dark:text-neutral-300' />,
        href: '/support',
    },
    {
        title: 'Profile',
        icon: <User className='h-full w-full text-neutral-600 dark:text-neutral-300' />,
        href: '/profile',
    },
];

export function TopDockNavigation() {
    return (
        <div className='fixed top-6 left-1/2 max-w-full -translate-x-1/2 z-50 pointer-events-none'>
            <div className="pointer-events-auto">
                <Dock className='bg-white/60 backdrop-blur-md border border-white/40 shadow-xl'>
                    {NAV_ITEMS.map((item, idx) => (
                        <Link key={idx} href={item.href} passHref>
                            <DockItem
                                className='aspect-square rounded-full bg-white/50 hover:bg-white transition-colors dark:bg-neutral-800'
                            >
                                <DockLabel>{item.title}</DockLabel>
                                <DockIcon>{item.icon}</DockIcon>
                            </DockItem>
                        </Link>
                    ))}
                </Dock>
            </div>
        </div>
    );
}
