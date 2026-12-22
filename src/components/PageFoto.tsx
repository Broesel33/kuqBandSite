import Image from "next/image";
import { cloudinaryUrl } from "@/lib/cloudinary";
import { galerieAlt } from "@/data/galerie";

/**
 * Foto aus der Galerie im Seitenkopf. Am Computer rechts, am Handy als Streifen
 * darunter. Der Alternativtext kommt aus den Galeriedaten.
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
        alt={galerieAlt(publicId)}
        fill
        priority
        sizes="(min-width: 900px) 40vw, 100vw"
        style={{ objectFit: "cover", objectPosition: focus }}
      />
    </div>
  );
}
