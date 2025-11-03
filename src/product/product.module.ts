import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { DataPersistenceService } from './services/data-persistence.service';

@Module({
  controllers: [ProductController],
  providers: [ProductService, DataPersistenceService],
  exports: [ProductService],
})
export class ProductModule {}
