export type Product = {
  name: string;
  category: string;
  id: string;
  price: number;
  imageUrl?: string;
  shopName?: string;
  reviewAverage?: number;
  reviewCount?: number;
  url?: string;
  tags?: string[];
};
