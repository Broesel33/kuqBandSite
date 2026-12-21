import Image from "next/image";
import { cloudinaryUrl } from "@/lib/cloudinary";

/**
 * Foto aus der Galerie im Seitenkopf. Am Computer rechts, am Handy als Streifen
 * darunter. Reine Stimmung, deshalb ohne Alternativtext.
 */
export default function PageFoto({
  publicId,
  focus = "50% 50%",
  nurBreit = false,
}: {
  publicId: string;
  /** Welcher Bildausschnitt sichtbar bleibt (CSS object-position) */
  focus?: string;
  /** Am Handy ausblenden */
  nurBreit?: boolean;
}) {
  return (
    <div className={nurBreit ? "page-foto page-foto-nur-breit" : "page-foto"}>
      <Image
        src={cloudinaryUrl(publicId, { width: 1200 })}
        alt=""
        fill
        priority
        sizes="(min-width: 900px) 40vw, 100vw"
        style={{ objectFit: "cover", objectPosition: focus }}
      />
    </div>
  );
}
