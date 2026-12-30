export interface CafeSettingsResponse {
  id: string;
  name: string;
  englishName: string;
  address: string;
  phone: string | null;
  slogan: string | null;
  instagramLink: string | null;
  openingTime: string;
  closingTime: string;
  logo: string | null;
  createdAt: Date;
  updatedAt: Date;
}
