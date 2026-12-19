import type { ReactNode } from 'react';

interface SectionContainerProps {
  id?: string;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  padded?: boolean;
}

export function SectionContainer({
  id,
  children,
  className = '',
  innerClassName = '',
  padded = true,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={`${padded ? 'py-8 xs:py-10 sm:py-14 md:py-section' : ''} ${className}`}
    >
      <div
        className={`max-w-[1200px] mx-auto px-4 xs:px-4 sm:px-6 ${innerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
