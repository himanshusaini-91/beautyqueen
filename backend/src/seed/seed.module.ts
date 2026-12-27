import { Module } from '@nestjs/common';
import { ProductsModule } from '../products/products.module';
import { TreatmentsModule } from '../treatments/treatments.module';
import { SeedService } from './seed.service';

@Module({
  imports: [ProductsModule, TreatmentsModule],
  providers: [SeedService],
})
export class SeedModule {}
