import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { ProductService } from './product.service';
import { DataPersistenceService } from './services/data-persistence.service';
import { QueryProductsDto } from './dto/query-products.dto';
import { Product } from './interfaces/product.interface';

describe('ProductService', () => {
  let service: ProductService;
  let dataPersistenceService: DataPersistenceService;

  const mockProduct: Product = {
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

  const mockDataPersistenceService = {
    readProducts: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductService,
        {
          provide: DataPersistenceService,
          useValue: mockDataPersistenceService,
        },
      ],
    }).compile();

    service = module.get<ProductService>(ProductService);
    dataPersistenceService = module.get<DataPersistenceService>(DataPersistenceService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });


  describe('findAll', () => {
    it('should return paginated products', async () => {
      const mockProducts = [mockProduct];
      const queryDto: QueryProductsDto = {
        page: 1,
        limit: 10,
      };

      mockDataPersistenceService.readProducts.mockResolvedValue(mockProducts);

      const result = await service.findAll(queryDto);

      expect(result.data).toHaveLength(1);
      expect(result.total).toBe(1);
      expect(result.page).toBe(1);
      expect(result.limit).toBe(10);
      expect(result.totalPages).toBe(1);
    });

    it('should filter products by search term', async () => {
      const mockProducts = [mockProduct];
      const queryDto: QueryProductsDto = {
        search: 'Test',
        page: 1,
        limit: 10,
      };

      mockDataPersistenceService.readProducts.mockResolvedValue(mockProducts);

      const result = await service.findAll(queryDto);

      expect(result.data).toHaveLength(1);
      expect(result.data[0].name).toBe('Test Product');
    });

    it('should filter products by category', async () => {
      const mockProducts = [mockProduct];
      const queryDto: QueryProductsDto = {
        category: 'Test Category',
        page: 1,
        limit: 10,
      };

      mockDataPersistenceService.readProducts.mockResolvedValue(mockProducts);

      const result = await service.findAll(queryDto);

      expect(result.data).toHaveLength(1);
      expect(result.data[0].category).toBe('Test Category');
    });
  });

  describe('findOne', () => {
    it('should return a product by id', async () => {
      const mockProducts = [mockProduct];
      mockDataPersistenceService.readProducts.mockResolvedValue(mockProducts);

      const result = await service.findOne('1');

      expect(result).toEqual(mockProduct);
    });

    it('should throw NotFoundException when product not found', async () => {
      mockDataPersistenceService.readProducts.mockResolvedValue([]);

      await expect(service.findOne('999')).rejects.toThrow(NotFoundException);
    });
  });


  describe('getCategories', () => {
    it('should return all categories', async () => {
      const mockProducts = [
        { ...mockProduct, category: 'Electronics' },
        { ...mockProduct, id: '2', category: 'Books' },
        { ...mockProduct, id: '3', category: 'Electronics' },
      ];

      mockDataPersistenceService.readProducts.mockResolvedValue(mockProducts);

      const result = await service.getCategories();

      expect(result).toEqual(['Books', 'Electronics']);
    });
  });

  describe('getBrands', () => {
    it('should return all brands', async () => {
      const mockProducts = [
        { ...mockProduct, brand: 'Apple' },
        { ...mockProduct, id: '2', brand: 'Samsung' },
        { ...mockProduct, id: '3', brand: 'Apple' },
      ];

      mockDataPersistenceService.readProducts.mockResolvedValue(mockProducts);

      const result = await service.getBrands();

      expect(result).toEqual(['Apple', 'Samsung']);
    });
  });
});
