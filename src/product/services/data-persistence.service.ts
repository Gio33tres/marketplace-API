import { Injectable, Logger } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { Product } from '../interfaces/product.interface';

@Injectable()
export class DataPersistenceService {
  private readonly logger = new Logger(DataPersistenceService.name);
  private readonly dataDir = path.join(process.cwd(), 'data');
  private readonly productsFile = path.join(this.dataDir, 'products.json');

  constructor() {
    this.ensureDataDirectory();
    this.initializeProductsFile();
  }

  private ensureDataDirectory(): void {
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
      this.logger.log('Created data directory');
    }
  }

  private initializeProductsFile(): void {
    if (!fs.existsSync(this.productsFile)) {
      const initialData = this.getSampleProducts();
      this.writeProducts(initialData);
      this.logger.log('Initialized products file with sample data');
    }
  }

  private getSampleProducts(): Product[] {
    return [
      {
        id: '1',
        name: 'iPhone 15 Pro',
        description: 'Latest iPhone with advanced camera system and A17 Pro chip',
        price: 999.99,
        category: 'Electronics',
        brand: 'Apple',
        sku: 'IPH15PRO-128-BLK',
        stock: 50,
        images: ['https://example.com/iphone15pro1.jpg', 'https://example.com/iphone15pro2.jpg'],
        specifications: {
          color: 'Black',
          storage: '128GB',
          screen: '6.1 inch',
          camera: '48MP',
          battery: 'Up to 23 hours'
        },
        isActive: true,
        rating: 4.5,
        reviewCount: 150,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '2',
        name: 'Samsung Galaxy S24',
        description: 'Premium Android smartphone with AI-powered features',
        price: 899.99,
        category: 'Electronics',
        brand: 'Samsung',
        sku: 'SGS24-256-BLU',
        stock: 30,
        images: ['https://example.com/galaxys24-1.jpg', 'https://example.com/galaxys24-2.jpg'],
        specifications: {
          color: 'Blue',
          storage: '256GB',
          screen: '6.2 inch',
          camera: '50MP',
          battery: 'Up to 24 hours'
        },
        isActive: true,
        rating: 4.3,
        reviewCount: 89,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '3',
        name: 'MacBook Pro 14"',
        description: 'Powerful laptop with M3 Pro chip for professionals',
        price: 1999.99,
        category: 'Computers',
        brand: 'Apple',
        sku: 'MBP14-M3PRO-512',
        stock: 25,
        images: ['https://example.com/macbookpro1.jpg', 'https://example.com/macbookpro2.jpg'],
        specifications: {
          color: 'Space Gray',
          storage: '512GB SSD',
          screen: '14.2 inch Liquid Retina XDR',
          processor: 'M3 Pro',
          memory: '18GB Unified Memory'
        },
        isActive: true,
        rating: 4.8,
        reviewCount: 67,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '4',
        name: 'Dell XPS 13',
        description: 'Ultra-thin laptop with stunning display and long battery life',
        price: 1299.99,
        category: 'Computers',
        brand: 'Dell',
        sku: 'XPS13-512-SIL',
        stock: 40,
        images: ['https://example.com/dellxps1.jpg', 'https://example.com/dellxps2.jpg'],
        specifications: {
          color: 'Silver',
          storage: '512GB SSD',
          screen: '13.4 inch FHD+',
          processor: 'Intel Core i7',
          memory: '16GB LPDDR5'
        },
        isActive: true,
        rating: 4.2,
        reviewCount: 123,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '5',
        name: 'Sony WH-1000XM5',
        description: 'Industry-leading noise canceling wireless headphones',
        price: 399.99,
        category: 'Audio',
        brand: 'Sony',
        sku: 'WH1000XM5-BLK',
        stock: 60,
        images: ['https://example.com/sonyheadphones1.jpg', 'https://example.com/sonyheadphones2.jpg'],
        specifications: {
          color: 'Black',
          type: 'Over-ear',
          battery: 'Up to 30 hours',
          connectivity: 'Bluetooth 5.2',
          features: 'Active Noise Cancellation'
        },
        isActive: true,
        rating: 4.6,
        reviewCount: 234,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
  }

  async readProducts(): Promise<Product[]> {
    try {
      const data = fs.readFileSync(this.productsFile, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      this.logger.error('Error reading products file:', error);
      return [];
    }
  }

  async writeProducts(products: Product[]): Promise<void> {
    try {
      fs.writeFileSync(this.productsFile, JSON.stringify(products, null, 2));
    } catch (error) {
      this.logger.error('Error writing products file:', error);
      throw error;
    }
  }

}
