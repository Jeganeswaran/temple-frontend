import type { ReactNode } from "react";
import type { I18n } from "@/i18n/get-i18n";
import { getTempleCover, getTempleGallery, wikipediaArticleUrl, type GalleryPhoto } from "../../services/temple-photos";
import type { Temple } from "../../types";
import { PhotoGallery } from "./photo-gallery";
import { DetailSection } from "./section";

const messageClass = "col-span-full rounded-2xl border border-sand-200 bg-white p-8 text-center text-sand-600";

function GalleryFrame({ i18n, children }: { i18n: I18n; children: ReactNode }) {
  return (
    <DetailSection id="gallery" kicker={i18n.t("gallery")}>
      <h2 className="heading-sub mb-2">{i18n.t("gallery")}</h2>
      <p className="mb-5 text-sm text-sand-600">{i18n.t("galleryP")}</p>
      {children}
    </DetailSection>
  );
}

/** Suspense fallback while photos are fetched */
export function TempleGallerySkeleton({ i18n }: { i18n: I18n }) {
  return (
    <GalleryFrame i18n={i18n}>
      <div className={messageClass}>⏳ {i18n.t("loading")}</div>
    </GalleryFrame>
  );
}

export async function TempleGallery({ temple, i18n }: { temple: Temple; i18n: I18n }) {
  const [cover, gallery] = await Promise.all([getTempleCover(temple), getTempleGallery(temple)]);
  const photos: GalleryPhoto[] = gallery.length ? gallery : cover ? [{ src: cover, page: wikipediaArticleUrl(temple), title: i18n.pick(temple.name) }] : [];
  return (
    <GalleryFrame i18n={i18n}>
      {photos.length ? (
        <PhotoGallery
          photos={photos}
          labels={{
            viewer: i18n.t("photoViewer"),
            close: i18n.t("close"),
            previous: i18n.t("prevPhoto"),
            next: i18n.t("nextPhoto"),
            viewOnCommons: i18n.t("viewOnCommons"),
          }}
        />
      ) : (
        <div className={messageClass}>🙏 {i18n.t("noPhotos")}</div>
      )}
    </GalleryFrame>
  );
}
