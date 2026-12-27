import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model, SortOrder } from 'mongoose';
import { Product, ProductDocument } from './schemas/product.schema';

export interface ProductQueryParams {
  category?: string;
  search?: string;
  sort?: string;
}

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name)
    private readonly productModel: Model<ProductDocument>,
  ) {}

  async findAll(query: ProductQueryParams = {}): Promise<ProductDocument[]> {
    const filter: Record<string, unknown> = {};

    if (query.category && query.category.toLowerCase() !== 'all') {
      filter.category = query.category;
    }

    if (query.search && query.search.trim().length > 0) {
      const escaped = query.search
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [
        { name: regex },
        { subtitle: regex },
        { category: regex },
        { description: regex },
      ];
    }

    let sortSpec: Record<string, SortOrder> = { sortOrder: 1 };
    if (query.sort === 'low') {
      sortSpec = { price: 1, sortOrder: 1 };
    } else if (query.sort === 'high') {
      sortSpec = { price: -1, sortOrder: 1 };
    }

    return this.productModel.find(filter).sort(sortSpec).exec();
  }

  async findByIdOrSlug(idOrSlug: string): Promise<ProductDocument> {
    let product: ProductDocument | null = null;

    if (isValidObjectId(idOrSlug)) {
      product = await this.productModel.findById(idOrSlug).exec();
    }

    if (!product) {
      product = await this.productModel.findOne({ slug: idOrSlug }).exec();
    }

    if (!product) {
      throw new NotFoundException(`Product "${idOrSlug}" not found`);
    }

    return product;
  }

  async getCategories(): Promise<string[]> {
    const categories = await this.productModel.distinct('category').exec();
    return ['All', ...categories];
  }
}
