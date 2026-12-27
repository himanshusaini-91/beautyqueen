import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Treatment, TreatmentDocument } from './schemas/treatment.schema';

@Injectable()
export class TreatmentsService {
  constructor(
    @InjectModel(Treatment.name)
    private readonly treatmentModel: Model<TreatmentDocument>,
  ) {}

  async findAll(): Promise<TreatmentDocument[]> {
    return this.treatmentModel.find().sort({ sortOrder: 1 }).exec();
  }
}
