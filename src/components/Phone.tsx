import Image from 'next/image';

export function Phone({
  src,
  alt,
  className = '',
  preload = false,
  sizes = '(min-width: 768px) 300px, 70vw',
}: {
  src: string;
  alt: string;
  className?: string;
  preload?: boolean;
  sizes?: string;
}) {
  return (
    <div className={`rounded-[2.6rem] border-[10px] border-black bg-black shadow-[0_24px_48px_rgb(0_0_0/0.45)] ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={1170}
        height={2532}
        sizes={sizes}
        preload={preload}
        className="h-auto w-full rounded-[2rem]"
      />
    </div>
  );
}
