import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { QueryProductsDto } from './dto/query-products.dto';
import { ProductResponseDto } from './dto/product-response.dto';
import { DataPersistenceService } from './services/data-persistence.service';
import { Product, ProductFilters, PaginationOptions, PaginatedResponse } from './interfaces/product.interface';

@Injectable()
export class ProductService {
  private readonly logger = new Logger(ProductService.name);

  constructor(private readonly dataPersistenceService: DataPersistenceService) {}


  async findAll(queryDto: QueryProductsDto): Promise<PaginatedResponse<ProductResponseDto>> {
    this.logger.log('Finding all products with filters');
    
    const products = await this.dataPersistenceService.readProducts();
    const filters: ProductFilters = {
      search: queryDto.search,
      category: queryDto.category,
      brand: queryDto.brand,
      minPrice: queryDto.minPrice,
      maxPrice: queryDto.maxPrice,
    };

    const paginationOptions: PaginationOptions = {
      page: queryDto.page || 1,
      limit: queryDto.limit || 10,
      sortBy: queryDto.sortBy || 'createdAt',
      sortOrder: queryDto.sortOrder || 'desc',
    };

    const filteredProducts = this.applyFilters(products, filters);
    const sortedProducts = this.applySorting(filteredProducts, paginationOptions);
    const paginatedProducts = this.applyPagination(sortedProducts, paginationOptions);

    return {
      data: paginatedProducts.map(product => this.mapToResponseDto(product)),
      total: filteredProducts.length,
      page: paginationOptions.page,
      limit: paginationOptions.limit,
      totalPages: Math.ceil(filteredProducts.length / paginationOptions.limit),
    };
  }

  async findOne(id: string): Promise<ProductResponseDto> {
    this.logger.log(`Finding product with id: ${id}`);
    
    const products = await this.dataPersistenceService.readProducts();
    const product = products.find(p => p.id === id);

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return this.mapToResponseDto(product);
  }


  async getCategories(): Promise<string[]> {
    this.logger.log('Getting all categories');
    
    const products = await this.dataPersistenceService.readProducts();
    const categories = [...new Set(products.map(p => p.category))];
    return categories.sort();
  }

  async getBrands(): Promise<string[]> {
    this.logger.log('Getting all brands');
    
    const products = await this.dataPersistenceService.readProducts();
    const brands = [...new Set(products.map(p => p.brand))];
    return brands.sort();
  }

  private applyFilters(products: Product[], filters: ProductFilters): Product[] {
    return products.filter(product => {
      if (filters.search && !this.matchesSearch(product, filters.search)) {
        return false;
      }
      if (filters.category && product.category !== filters.category) {
        return false;
      }
      if (filters.brand && product.brand !== filters.brand) {
        return false;
      }
      if (filters.minPrice && product.price < filters.minPrice) {
        return false;
      }
      if (filters.maxPrice && product.price > filters.maxPrice) {
        return false;
      }
      if (filters.isActive !== undefined && product.isActive !== filters.isActive) {
        return false;
      }
      return true;
    });
  }

  private matchesSearch(product: Product, searchTerm: string): boolean {
    const search = searchTerm.toLowerCase();
    return (
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search) ||
      product.brand.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search) ||
      product.sku.toLowerCase().includes(search)
    );
  }

  private applySorting(products: Product[], options: PaginationOptions): Product[] {
    return products.sort((a, b) => {
      const aValue = this.getNestedValue(a, options.sortBy);
      const bValue = this.getNestedValue(b, options.sortBy);

      if (aValue < bValue) {
        return options.sortOrder === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return options.sortOrder === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }

  private getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  }

  private applyPagination(products: Product[], options: PaginationOptions): Product[] {
    const startIndex = (options.page - 1) * options.limit;
    const endIndex = startIndex + options.limit;
    return products.slice(startIndex, endIndex);
  }


  private mapToResponseDto(product: Product): ProductResponseDto {
    return {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      brand: product.brand,
      sku: product.sku,
      stock: product.stock,
      images: product.images,
      specifications: product.specifications,
      isActive: product.isActive,
      rating: product.rating,
      reviewCount: product.reviewCount,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    };
  }
}
