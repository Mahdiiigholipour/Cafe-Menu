export interface GalleryImageResponse {
  id: string;
  image: string;
  alt: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
