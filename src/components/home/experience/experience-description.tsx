import type { ReactNode } from 'react';

interface ExperienceDescriptionProps {
    readonly children: ReactNode;
}

export function ExperienceDescription({ children }: ExperienceDescriptionProps) {
    return (
        <p className="border-l-2 border-primary/40 pl-4 text-base leading-relaxed text-foreground/80">
            {children}
        </p>
    );
}
