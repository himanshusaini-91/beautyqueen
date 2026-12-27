import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from '../products/schemas/product.schema';
import {
  Treatment,
  TreatmentDocument,
} from '../treatments/schemas/treatment.schema';

const SEED_PRODUCTS = [
  {
    slug: 'petal-dew-serum',
    name: 'Petal Dew Serum',
    subtitle: 'Hydrating serum · 30 ml',
    description:
      'A feather-light hydrating serum formulated to leave skin plump, calm, and softly luminous through every routine.',
    price: 3499,
    category: 'Serums',
    badge: 'BESTSELLER',
    image: '/images/serum.webp',
    placeholderColor: 'rgb(235, 206, 194)',
    sortOrder: 1,
    featured: true,
    stock: 100,
  },
  {
    slug: 'cloud-veil-cream',
    name: 'Cloud Veil Cream',
    subtitle: 'Daily moisturizer · 50 ml',
    description:
      'A whipped everyday moisturizer that cushions the skin barrier with lasting, breathable comfort.',
    price: 3999,
    category: 'Moisturizers',
    badge: null,
    image: '/images/cream.webp',
    placeholderColor: 'rgb(233, 223, 207)',
    sortOrder: 2,
    featured: true,
    stock: 100,
  },
  {
    slug: 'rose-intention-oil',
    name: 'Rose Intention Oil',
    subtitle: 'Nourishing face oil · 30 ml',
    description:
      'A silky rose-infused facial oil designed to seal in hydration and restore a quiet, healthy radiance.',
    price: 4499,
    category: 'Face Oils',
    badge: null,
    image: '/images/oil.webp',
    placeholderColor: 'rgb(225, 190, 187)',
    sortOrder: 3,
    featured: true,
    stock: 100,
  },
  {
    slug: 'soft-focus-mist',
    name: 'Soft Focus Mist',
    subtitle: 'Refreshing face mist · 100 ml',
    description:
      'A fine botanical veil that refreshes, balances, and softens skin whenever you need a moment to reset.',
    price: 2299,
    category: 'Mists',
    badge: 'NEW',
    image: '/images/mist.webp',
    placeholderColor: 'rgb(221, 209, 216)',
    sortOrder: 4,
    featured: true,
    stock: 100,
  },
];

const SEED_TREATMENTS = [
  {
    slug: 'restorative-facial-massage',
    name: 'Restorative Facial Massage',
    duration: '30 min',
    description: 'Gentle facial massage focused on relaxation.',
    price: 2499,
    sortOrder: 1,
  },
  {
    slug: 'the-signature-facial',
    name: 'The Signature Facial',
    duration: '60 min',
    description: 'A personalized cleanse, mask, and moisturizing finish.',
    price: 4999,
    sortOrder: 2,
  },
];

@Injectable()
export class SeedService implements OnModuleInit {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectModel(Product.name)
    private readonly productModel: Model<ProductDocument>,
    @InjectModel(Treatment.name)
    private readonly treatmentModel: Model<TreatmentDocument>,
  ) {}

  async onModuleInit() {
    for (const product of SEED_PRODUCTS) {
      await this.productModel.updateOne(
        { slug: product.slug },
        { $setOnInsert: product },
        { upsert: true },
      );
    }

    for (const treatment of SEED_TREATMENTS) {
      await this.treatmentModel.updateOne(
        { slug: treatment.slug },
        { $setOnInsert: treatment },
        { upsert: true },
      );
    }

    this.logger.log(
      `Seeded BeautyQueen catalog (${SEED_PRODUCTS.length} products, ${SEED_TREATMENTS.length} treatments).`,
    );
  }
}
