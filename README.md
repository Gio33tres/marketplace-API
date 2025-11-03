# Marketplace Backend API

A comprehensive NestJS backend API for a marketplace application with product management, data persistence, and comprehensive testing.

## 🚀 Features

- **Product Fetching**: Read-only product data retrieval from JSON files
- **Advanced Filtering**: Search, filter by category, brand, price range
- **Pagination & Sorting**: Efficient data handling with configurable pagination
- **API Documentation**: Interactive Swagger/OpenAPI documentation
- **Static Data**: JSON file-based product data with sample products
- **Comprehensive Testing**: Unit tests and end-to-end tests with Jest
- **Type Safety**: Full TypeScript implementation
- **Validation**: Input validation with class-validator

## 📋 Prerequisites

- Node.js (version 16 or higher)
- npm (comes with Node.js)

## 🛠️ Installation

1. Navigate to the API directory:
   ```bash
   cd API
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## 🏃‍♂️ Running the Application

### Development Mode
```bash
npm run start:dev
```

### Production Mode
```bash
npm run build
npm run start:prod
```

### Debug Mode
```bash
npm run start:debug
```

The application will start on `http://localhost:3000` by default.

## 📚 API Documentation

Once running, access the interactive Swagger documentation at:
**http://localhost:3000/api**

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### Tests with Coverage
```bash
npm run test:cov
```

### End-to-End Tests
```bash
npm run test:e2e
```

### Watch Mode
```bash
npm run test:watch
```

## 📡 API Endpoints

### Products (Read-Only)
- `GET /products` - Get all products (with filtering and pagination)
- `GET /products/:id` - Get a specific product by ID
- `GET /products/categories` - Get all product categories
- `GET /products/brands` - Get all product brands

### Query Parameters (GET /products)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)
- `search` - Search term for name, description, brand, category, or SKU
- `category` - Filter by category
- `brand` - Filter by brand
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `sortBy` - Sort field (default: createdAt)
- `sortOrder` - Sort order: asc or desc (default: desc)

## 📁 Project Structure

```
API/
├── src/
│   ├── product/
│   │   ├── dto/                    # Data Transfer Objects
│   │   ├── interfaces/             # TypeScript interfaces
│   │   ├── services/               # Business logic services
│   │   ├── product.controller.ts   # HTTP controllers
│   │   ├── product.service.ts      # Business logic
│   │   ├── product.module.ts       # Module definition
│   │   └── *.spec.ts              # Unit tests
│   ├── app.module.ts              # Root module
│   └── main.ts                    # Application entry point
├── test/                          # End-to-end tests
├── data/                          # JSON data files (auto-created)
└── docs/                          # Documentation files
```

## 💾 Data Storage

The application uses static JSON files for product data:
- **Location**: `data/products.json`
- **Auto-creation**: Sample data is created automatically on first run
- **Format**: JSON array of product objects
- **Read-only**: Products are fetched from static data, no modifications allowed

## 🔧 Available Scripts

- `npm run start` - Start the application
- `npm run start:dev` - Start in development mode with hot reload
- `npm run start:debug` - Start in debug mode
- `npm run start:prod` - Start in production mode
- `npm run build` - Build the application
- `npm run test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:cov` - Run tests with coverage report
- `npm run test:e2e` - Run end-to-end tests
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## 🌍 Environment Variables

- `PORT` - Server port (default: 3000)

Example:
```bash
PORT=8080 npm run start:dev
```

## 📖 Documentation

- [Run Instructions](run.md) - Detailed setup and run guide
- [Project Plan](PROJECT_PLAN.md) - Comprehensive project documentation
- [AI Prompts](prompts.md) - AI productivity prompts for development

## 🚀 Quick Start Example

1. **Start the application:**
   ```bash
   npm run start:dev
   ```

2. **Access the API documentation:**
   Open http://localhost:3000/api in your browser

3. **Test the API:**
   ```bash
   # Get all products
   curl http://localhost:3000/products
   
   # Get a specific product
   curl http://localhost:3000/products/1
   
   # Filter products by category
   curl "http://localhost:3000/products?category=Electronics"
   
   # Filter products by price range
   curl "http://localhost:3000/products?minPrice=100&maxPrice=500"
   
   # Search products
   curl "http://localhost:3000/products?search=iPhone"
   
   # Get all categories
   curl http://localhost:3000/products/categories
   
   # Get all brands
   curl http://localhost:3000/products/brands
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run the test suite
6. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the [Run Instructions](run.md) for setup help
- Review the [Project Plan](PROJECT_PLAN.md) for detailed documentation
- Use the [AI Prompts](prompts.md) for development assistance
