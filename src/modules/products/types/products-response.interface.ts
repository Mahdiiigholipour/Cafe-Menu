export interface ProductsResponse {
  id: string;
  englishName: string;
  persianName: string | null;
  price: number;
  description: string | null;
  image: string | null;
  isActive: boolean;
  categoryId: string;
  category: {
    id: string;
    englishName: string;
    persianName: string | null;
  } | null;
  createdAt: Date;
  updatedAt: Date;
}
