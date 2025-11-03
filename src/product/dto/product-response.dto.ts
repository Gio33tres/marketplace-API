import { ApiProperty } from '@nestjs/swagger';

export class ProductResponseDto {
  @ApiProperty({ description: 'Product ID', example: '1' })
  id: string;

  @ApiProperty({ description: 'Product name', example: 'iPhone 15 Pro' })
  name: string;

  @ApiProperty({ description: 'Product description', example: 'Latest iPhone with advanced camera system' })
  description: string;

  @ApiProperty({ description: 'Product price', example: 999.99 })
  price: number;

  @ApiProperty({ description: 'Product category', example: 'Electronics' })
  category: string;

  @ApiProperty({ description: 'Product brand', example: 'Apple' })
  brand: string;

  @ApiProperty({ description: 'Product SKU', example: 'IPH15PRO-128-BLK' })
  sku: string;

  @ApiProperty({ description: 'Stock quantity', example: 50 })
  stock: number;

  @ApiProperty({ description: 'Product images URLs', example: ['https://example.com/image1.jpg'] })
  images: string[];

  @ApiProperty({ description: 'Product specifications', example: { color: 'Black', storage: '128GB' } })
  specifications: Record<string, any>;

  @ApiProperty({ description: 'Product is active', example: true })
  isActive: boolean;

  @ApiProperty({ description: 'Product rating', example: 4.5 })
  rating: number;

  @ApiProperty({ description: 'Number of reviews', example: 150 })
  reviewCount: number;

  @ApiProperty({ description: 'Creation date', example: '2024-01-15T10:30:00Z' })
  createdAt: string;

  @ApiProperty({ description: 'Last update date', example: '2024-01-15T10:30:00Z' })
  updatedAt: string;
}
