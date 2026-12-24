"use client";
import Link from "next/link";
import {
    Navbar,
    NavBody,
    NavItems,
    MobileNav,
    NavbarLogo,
    MobileNavHeader,
    MobileNavToggle,
    MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { useState } from "react";
import TrueFocus from "@/components/ui/true-focus";

export function NavBar() {
    const navItems = [
        {
            name: "Projects",
            link: "/projects",
        },
        {
            name: "Work",
            link: "/work",
        },
        {
            name: "Contact",
            link: "/contact",
        },
    ];

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="relative w-full">
            <Navbar>
                {/* Desktop Navigation */}
                <NavBody>
                    <NavbarLogo />
                    <NavItems items={navItems} />
                </NavBody>

                {/* Mobile Navigation */}
                <MobileNav>
                    <MobileNavHeader>
                        <NavbarLogo />
                        <MobileNavToggle
                            isOpen={isMobileMenuOpen}
                            onClick={() => setIsMobileMenuOpen((open) => !open)}
                        />
                    </MobileNavHeader>

                    <MobileNavMenu
                        isOpen={isMobileMenuOpen}
                    >
                        {navItems.map((item) => (
                            <Link
                                key={item.link}
                                href={item.link}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="relative text-neutral-300"
                            >
                                <span className="block">{item.name}</span>
                            </Link>
                        ))}
                    </MobileNavMenu>
                </MobileNav>
            </Navbar>

            <TitleContainer />
        </div>
    );
}

const TitleContainer = () => {
    return (
        <div className="container mx-auto p-8 pt-24 text-orange-400">
            <TrueFocus manualMode={false} sentence="La Doi Pasi de IT devlog" />
        </div>
    );
};
