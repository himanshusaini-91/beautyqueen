import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type TreatmentDocument = HydratedDocument<Treatment>;

@Schema({ timestamps: true, collection: 'treatments' })
export class Treatment {
  @Prop({ required: true, unique: true, trim: true })
  slug: string;

  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, trim: true })
  duration: string;

  @Prop({ required: true, trim: true })
  description: string;

  @Prop({ required: true, min: 0 })
  price: number;

  @Prop({ required: true, default: 0 })
  sortOrder: number;
}

export const TreatmentSchema = SchemaFactory.createForClass(Treatment);
