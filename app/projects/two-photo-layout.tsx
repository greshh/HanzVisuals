import PhotoLayout, { type PhotoImage } from "./photo-layout";

interface TwoPhotoLayoutProps {
  images: readonly [PhotoImage, PhotoImage];
}

export default function TwoPhotoLayout({ images }: TwoPhotoLayoutProps) {
  return <PhotoLayout images={images} />;
}
