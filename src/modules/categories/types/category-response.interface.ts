export interface CategoriesResponse {
  id: string;
  englishName: string;
  persianName: string | null;
  description: string | null;
  image: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
