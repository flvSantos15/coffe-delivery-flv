export type TCreateProductDto = {
  name: string;
  priceInCents: number;
  isActive?: boolean;
  description?: string;
};
