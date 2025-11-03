import { Test, TestingModule } from '@nestjs/testing';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { QueryProductsDto } from './dto/query-products.dto';
import { ProductResponseDto } from './dto/product-response.dto';
import { PaginatedResponse } from './interfaces/product.interface';

describe('ProductController', () => {
  let controller: ProductController;
  let service: ProductService;

  const mockProductResponse: ProductResponseDto = {
    id: '1',
    name: 'Test Product',
    description: 'Test Description',
    price: 99.99,
    category: 'Test Category',
    brand: 'Test Brand',
    sku: 'TEST-SKU',
    stock: 10,
    images: ['test-image.jpg'],
    specifications: { color: 'red' },
    isActive: true,
    rating: 4.5,
    reviewCount: 10,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  };

  const mockPaginatedResponse: PaginatedResponse<ProductResponseDto> = {
    data: [mockProductResponse],
    total: 1,
    page: 1,
    limit: 10,
    totalPages: 1,
  };

  const mockProductService = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    getCategories: jest.fn(),
    getBrands: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductController],
      providers: [
        {
          provide: ProductService,
          useValue: mockProductService,
        },
      ],
    }).compile();

    controller = module.get<ProductController>(ProductController);
    service = module.get<ProductService>(ProductService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });


  describe('findAll', () => {
    it('should return paginated products', async () => {
      const queryDto: QueryProductsDto = {
        page: 1,
        limit: 10,
      };

      mockProductService.findAll.mockResolvedValue(mockPaginatedResponse);

      const result = await controller.findAll(queryDto);

      expect(service.findAll).toHaveBeenCalledWith(queryDto);
      expect(result).toEqual(mockPaginatedResponse);
    });
  });

  describe('findOne', () => {
    it('should return a product by id', async () => {
      mockProductService.findOne.mockResolvedValue(mockProductResponse);

      const result = await controller.findOne('1');

      expect(service.findOne).toHaveBeenCalledWith('1');
      expect(result).toEqual(mockProductResponse);
    });
  });


  describe('getCategories', () => {
    it('should return all categories', async () => {
      const categories = ['Electronics', 'Books', 'Clothing'];
      mockProductService.getCategories.mockResolvedValue(categories);

      const result = await controller.getCategories();

      expect(service.getCategories).toHaveBeenCalled();
      expect(result).toEqual(categories);
    });
  });

  describe('getBrands', () => {
    it('should return all brands', async () => {
      const brands = ['Apple', 'Samsung', 'Nike'];
      mockProductService.getBrands.mockResolvedValue(brands);

      const result = await controller.getBrands();

      expect(service.getBrands).toHaveBeenCalled();
      expect(result).toEqual(brands);
    });
  });
});
