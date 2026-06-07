import Image from "next/image";

export function IPhoneFrame({src, alt}: {src: string; alt: string}) {
  return (
    <div className="relative mx-auto w-full max-w-[310px] rounded-[50px] border border-white/30 bg-gradient-to-b from-neutral-700 to-neutral-950 p-2 shadow-glass">
      <div className="absolute left-1/2 top-4 z-10 h-7 w-28 -translate-x-1/2 rounded-full bg-neutral-950 shadow-inner" />
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[40px] bg-white">
        <Image src={src} alt={alt} fill sizes="310px" className="object-cover object-top" />
      </div>
    </div>
  );
}
