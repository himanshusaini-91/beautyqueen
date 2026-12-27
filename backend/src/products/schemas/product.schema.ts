import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true, collection: 'products' })
export class Product {
  @Prop({ required: true, unique: true, trim: true })
  slug: string;

  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, trim: true })
  subtitle: string;

  @Prop({ required: true, trim: true })
  description: string;

  @Prop({ required: true, min: 0 })
  price: number;

  @Prop({
    required: true,
    enum: ['Serums', 'Moisturizers', 'Face Oils', 'Mists'],
  })
  category: string;

  @Prop({ type: String, default: null })
  badge: string | null;

  @Prop({ required: true })
  image: string;

  @Prop({ required: true })
  placeholderColor: string;

  @Prop({ required: true, default: 0 })
  sortOrder: number;

  @Prop({ default: true })
  featured: boolean;

  @Prop({ default: 100 })
  stock: number;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
