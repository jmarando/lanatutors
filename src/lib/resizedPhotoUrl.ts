// Tutor photos are uploaded straight from phones and cameras, often several MB each. Public pages ask storage for a
// copy that fits within `box` pixels. "contain" keeps the photo's own shape, so it is framed as the original was.
export function resizedPhotoUrl(url: string, box: number): string {
  if (!url.includes("/storage/v1/object/public/")) return url;
  const resized = new URL(url.replace("/storage/v1/object/public/", "/storage/v1/render/image/public/"));
  resized.searchParams.set("width", String(box));
  resized.searchParams.set("height", String(box));
  resized.searchParams.set("resize", "contain");
  resized.searchParams.set("quality", "75");
  return resized.toString();
}
