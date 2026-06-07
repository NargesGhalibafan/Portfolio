import Image from "next/image";

export function MacBookFrame({src, alt}: {src: string; alt: string}) {
  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="rounded-t-[28px] border border-white/30 bg-gradient-to-b from-neutral-800 to-neutral-950 p-3 shadow-glass">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-white ring-1 ring-white/10">
          <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 78vw, 94vw" className="object-cover object-top" />
        </div>
      </div>
      <div className="mx-auto h-4 w-[92%] rounded-b-[32px] bg-gradient-to-b from-neutral-300 via-neutral-400 to-neutral-600 shadow-soft" />
      <div className="mx-auto h-1 w-[34%] rounded-b-full bg-neutral-500/60" />
    </div>
  );
}
