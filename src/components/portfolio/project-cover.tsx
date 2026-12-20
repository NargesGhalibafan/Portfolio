import Image from "next/image";
import type {CaseMedia, CaseStudy} from "@/types";

export function ProjectCover({study, cover = study.cover, alt = "", preload = false}: {
  study: CaseStudy; cover?: CaseMedia; alt?: string; preload?: boolean;
}) {
  const {art} = study;

  if (!art) {
    return (
      <div className="project-cover project-cover--flat" data-study={study.slug}>
        <Image
          src={cover.src} alt={alt} width={cover.width} height={cover.height}
          preload={preload}
          sizes={preload ? "(max-width: 760px) 94vw, 90vw" : "(max-width: 760px) 94vw, 64vw"}
        />
      </div>
    );
  }

  return (
    <div className="project-cover" style={{backgroundColor: study.tint}} data-kind={cover.kind} data-study={study.slug}>
      <Image
        className="project-backdrop" src={art.backdrop} alt="" fill preload={preload}
        sizes="(max-width: 760px) 94vw, 75vw"
      />
      <div className="project-artwork">
        <div className="project-screen">
          <Image
            src={cover.src} alt={alt} width={cover.width} height={cover.height}
            sizes="(max-width: 760px) 68vw, 54vw" loading={preload ? "eager" : undefined}
          />
        </div>
        {art.companion && (
          <div className="project-companion">
            <Image
              src={art.companion.src} alt="" width={art.companion.width} height={art.companion.height}
              sizes="(max-width: 760px) 17vw, 14vw"
            />
          </div>
        )}
      </div>
    </div>
  );
}
