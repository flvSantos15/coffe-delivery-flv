import { randomUUID } from 'node:crypto';
import { Product } from '../../domain/entities/product.entity';
import { IProductRepository } from '../../domain/repositories/product.repository';

export type CreateProductInput = {
  name: string;
  priceInCents: number;
  description?: string;
  isActive?: boolean;
};

export class CreateProductUseCase {
  constructor(private readonly repository: IProductRepository) { }

  async execute(input: CreateProductInput): Promise<Product> {
    const product = new Product({
      id: randomUUID(),
      name: input.name,
      isActive: input.isActive ?? true,
      priceInCents: input.priceInCents,
      description: input.description,
    });

    await this.repository.create(product);

    return product;
  }
}
