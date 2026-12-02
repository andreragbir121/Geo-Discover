export interface Country {
  id: number;
  name: string;
  country: string;
  country_code: string;
  population?: number;
  timezone: string;
  latitude: number;
  longitude: number;
}