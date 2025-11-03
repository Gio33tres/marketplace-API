import {
  Controller,
  Get,
  Param,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';
import { ProductService } from './product.service';
import { QueryProductsDto } from './dto/query-products.dto';
import { ProductResponseDto } from './dto/product-response.dto';
import { PaginatedResponseDto } from './dto/paginated-response.dto';
import { PaginatedResponse } from './interfaces/product.interface';

@ApiTags('products')
@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  @ApiOperation({ summary: 'Get all products with optional filtering and pagination' })
  @ApiResponse({
    status: 200,
    description: 'Products retrieved successfully',
    type: PaginatedResponseDto,
  })
  async findAll(@Query() queryDto: QueryProductsDto): Promise<PaginatedResponse<ProductResponseDto>> {
    return this.productService.findAll(queryDto);
  }

  @Get('categories')
  @ApiOperation({ summary: 'Get all product categories' })
  @ApiResponse({
    status: 200,
    description: 'Categories retrieved successfully',
    type: [String],
  })
  async getCategories(): Promise<string[]> {
    return this.productService.getCategories();
  }

  @Get('brands')
  @ApiOperation({ summary: 'Get all product brands' })
  @ApiResponse({
    status: 200,
    description: 'Brands retrieved successfully',
    type: [String],
  })
  async getBrands(): Promise<string[]> {
    return this.productService.getBrands();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a product by ID' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiResponse({
    status: 200,
    description: 'Product retrieved successfully',
    type: ProductResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async findOne(@Param('id') id: string): Promise<ProductResponseDto> {
    return this.productService.findOne(id);
  }
}
