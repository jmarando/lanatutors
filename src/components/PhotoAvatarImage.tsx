import { useState } from "react";
import { AvatarImage } from "@/components/ui/avatar";
import { resizedPhotoUrl } from "@/lib/resizedPhotoUrl";

interface PhotoAvatarImageProps {
  src?: string | null;
  // Longest side of the copy to ask for, in pixels: about four times the size of the circle on screen.
  box: number;
  alt: string;
}

// An avatar photo sized by storage, falling back to the original if the resized copy can't be fetched. Most tutor
// photos are portrait, so the circle crops them rather than stretching, a little above centre to keep heads whole.
export const PhotoAvatarImage = ({ src, box, alt }: PhotoAvatarImageProps) => {
  const [failed, setFailed] = useState<string | null>(null);
  if (!src) return null;
  const resized = resizedPhotoUrl(src, box);
  return (
    <AvatarImage
      src={failed === src ? src : resized}
      alt={alt}
      className="object-cover object-[50%_20%]"
      onLoadingStatusChange={(status) => {
        if (status === "error" && resized !== src) setFailed(src);
      }}
    />
  );
};
