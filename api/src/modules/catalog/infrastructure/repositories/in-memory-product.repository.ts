import { Product } from '../../domain/entities/product.entity';
import { IProductRepository } from '../../domain/repositories/product.repository';

export class InMemoryProductRepository implements IProductRepository {
  private readonly productsArray = new Map<string, Product>();

  create(product: Product): Promise<void> {
    this.productsArray.set(product.id, product);

    return Promise.resolve();
  }
}
