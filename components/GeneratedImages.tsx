import Image from "next/image";
import { Download, ImageIcon } from "lucide-react";
import type { GeneratedImage } from "@/lib/types";

export function GeneratedImages({ images }: { images: GeneratedImage[] }) {
  return (
    <section id="assets" className="page-shell mt-16">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase text-slate-500">Generated Image Module</p>
          <h2 className="font-display text-3xl font-black text-brand-navy">이미지 생성 결과</h2>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-lg bg-brand-green px-3 py-2 text-sm font-black text-brand-navy">
          <ImageIcon size={16} />
          Fallback 생성 활성화
        </span>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {images.map((image) => (
          <article
            key={image.id}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-ambient"
          >
            <div className="relative aspect-[4/3] bg-slate-100">
              <Image src={image.src} alt={image.title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
            </div>
            <div className="p-5">
              <p className="text-xs font-black uppercase text-brand-indigo">{image.type}</p>
              <h3 className="mt-1 font-display text-xl font-black text-brand-navy">{image.title}</h3>
              <p className="mt-2 text-sm font-semibold leading-6 text-slate-500">{image.description}</p>
              <a
                href={image.src}
                download={`${image.id}.svg`}
                className="focus-ring mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-line bg-white text-sm font-black text-brand-navy transition hover:bg-surface-low"
              >
                <Download size={16} />
                저장
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
