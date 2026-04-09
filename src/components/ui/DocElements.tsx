import React from 'react';

interface PartHeaderProps {
  partNumber: string;
  title: string;
  subtitle?: string;
  id: string;
}

export const PartHeader = ({ partNumber, title, subtitle, id }: PartHeaderProps) => (
  <div id={id} data-section className="pt-16 pb-8 border-b border-slate-700 mb-10">
    <p className="text-amber-500 text-sm font-semibold uppercase tracking-widest mb-2">{partNumber}</p>
    <h2 className="text-3xl md:text-4xl font-bold text-slate-100 font-serif">{title}</h2>
    {subtitle && (
      <p className="text-slate-400 text-lg mt-2 font-light italic">{subtitle}</p>
    )}
  </div>
);

interface SectionHeadingProps {
  number: string;
  title: string;
  id: string;
}

export const SectionHeading = ({ number, title, id }: SectionHeadingProps) => (
  <h3
    id={id}
    data-section
    className="text-xl font-bold text-slate-100 mt-10 mb-4 scroll-mt-24 flex items-baseline gap-3"
  >
    <span className="text-amber-500 font-mono text-base shrink-0">{number}</span>
    <span>{title}</span>
  </h3>
);

interface SubHeadingProps {
  children: React.ReactNode;
}

export const SubHeading = ({ children }: SubHeadingProps) => (
  <h4 className="text-base font-semibold text-amber-400 mt-6 mb-2 uppercase tracking-wide">
    {children}
  </h4>
);

interface BodyParagraphProps {
  children: React.ReactNode;
}

export const BodyParagraph = ({ children }: BodyParagraphProps) => (
  <p className="text-slate-300 leading-relaxed text-base mb-5 text-justify">{children}</p>
);

interface BulletListProps {
  items: React.ReactNode[];
}

export const BulletList = ({ items }: BulletListProps) => (
  <ul className="space-y-2 mb-5 ml-4">
    {items.map((item, i) => (
      <li key={i} className="flex items-start gap-3 text-slate-300 leading-relaxed text-base">
        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

interface LabeledItemProps {
  label: string;
  children: React.ReactNode;
}

export const LabeledItem = ({ label, children }: LabeledItemProps) => (
  <div className="mb-4 ml-4 pl-4 border-l border-slate-700">
    <p className="text-amber-400 font-semibold text-sm mb-1">{label}</p>
    <p className="text-slate-300 leading-relaxed text-base">{children}</p>
  </div>
);

export const Divider = () => <div className="border-t border-slate-800 my-10" />;

export const Gifon = () => <span className="text-green-800 font-semibold font-[cooper]">GIFON</span>;
export const Reslarc = () => <span className="text-amber-400 font-semibold font-[cooper]">RESLARC</span>;
