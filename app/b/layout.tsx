import { ViewTransition } from 'react';
import BackToTop from "@/components/BackToTop";

export default function BlogLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ViewTransition>
            {children}
            <BackToTop />
        </ViewTransition>
    );
}
