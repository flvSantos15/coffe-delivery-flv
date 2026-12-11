import assert from 'node:assert/strict';
import { beforeEach, describe, it } from 'node:test';
import { InMemoryProductRepository } from '../../infrastructure/repositories/in-memory-product.repository';
import { CreateProductUseCase } from './create-product.use-case';

describe('CreateProductUsecase', () => {
  let repository: InMemoryProductRepository;
  let useCase: CreateProductUseCase;

  beforeEach(() => {
    repository = new InMemoryProductRepository();
    useCase = new CreateProductUseCase(repository);
  });

  it('should create a product', async () => {
    const input = {
      name: 'Cafe com leite',
      priceInCents: 200,
      description: 'Cafe com leite',
      isActive: true,
    };

    const created = await useCase.execute(input);

    assert.equal(created.priceInCents, input.priceInCents);
    assert.equal(created.name, input.name);
    assert.equal(created.description, input.description);
    assert.equal(created.isAvailableForSale(), true);
  });

  it('should create an active product by default', async () => {
    const input = {
      name: 'Cafe com leite',
      priceInCents: 200,
      description: 'Cafe com leite',
    };

    const created = await useCase.execute(input);

    assert.equal(created.priceInCents, input.priceInCents);
    assert.equal(created.name, input.name);
    assert.equal(created.description, input.description);
    assert.equal(created.isAvailableForSale(), true);
  });

  it('should generate a product id', async () => {
    const created = await useCase.execute({
      name: 'Cafe com leite',
      priceInCents: 200,
    });

    assert.match(
      created.id,
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
    );
  });

  it('should generate different ids for each product', async () => {
    const input = {
      name: 'Cafe com leite',
      priceInCents: 200,
    };

    const first = await useCase.execute(input);
    const second = await useCase.execute(input);

    assert.notEqual(first.id, second.id);
  });
});
