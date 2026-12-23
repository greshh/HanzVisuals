import PhotoLayout, { type PhotoImage } from "./photo-layout";

interface ThreePhotoLayoutProps {
  images: readonly [PhotoImage, PhotoImage, PhotoImage];
}

export default function ThreePhotoLayout({ images }: ThreePhotoLayoutProps) {
  return <PhotoLayout images={images} />;
}
