import Link from 'next/link';

export function Breadcrumb({ crumb }: { crumb: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm font-bold text-mist">
      <Link href="/" className="hover:text-gold">Home</Link> <span aria-hidden>/</span> {crumb}
    </nav>
  );
}

export function ProsePage({ title, crumb, intro, children }: { title: string; crumb: string; intro?: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-10 pb-20 sm:pt-14">
      <Breadcrumb crumb={crumb} />
      <h1 className="title title-gold mt-6 text-5xl">{title}</h1>
      {intro && <p className="mt-4 text-lg font-bold text-mist">{intro}</p>}
      <div className="mt-8 space-y-4 text-lg leading-relaxed font-semibold text-white/90 [&_a]:font-extrabold [&_a]:text-gold [&_a]:underline [&_a]:underline-offset-4 [&_h2]:scroll-mt-20 [&_h2]:pt-6 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-normal [&_h2]:text-white [&_li]:ml-6 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
        {children}
      </div>
    </div>
  );
}
