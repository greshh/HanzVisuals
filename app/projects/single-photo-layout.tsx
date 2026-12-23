import PhotoLayout, { type PhotoImage } from "./photo-layout";

interface SinglePhotoLayoutProps {
  image: PhotoImage;
}

export default function SinglePhotoLayout({ image }: SinglePhotoLayoutProps) {
  return <PhotoLayout images={[image]} />;
}
