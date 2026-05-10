interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({ title, subtitle, centered = true }: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
      {subtitle && (
        <span className="text-saffron-dark text-sm font-semibold tracking-[0.2em] uppercase mb-3 block">
          {subtitle}
        </span>
      )}
      <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-red capitalize">
        {title}
      </h2>
      <div className={`mt-6 flex ${centered ? 'justify-center' : 'justify-start'}`}>
        <div className="flex items-center space-x-2">
          <div className="h-0.5 w-12 bg-gold"></div>
          <div className="w-2 h-2 rounded-full bg-saffron"></div>
          <div className="h-0.5 w-12 bg-gold"></div>
        </div>
      </div>
    </div>
  );
}
