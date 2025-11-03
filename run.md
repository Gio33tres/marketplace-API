# Marketplace Backend - How to Run

This guide will help you set up and run the NestJS marketplace backend application. This is a **read-only API** that fetches product data from static JSON files with advanced filtering capabilities.

## Prerequisites

Before running the application, make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js)
- **Git** (for version control)

## Installation

1. **Navigate to the API directory:**
   ```bash
   cd API
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## Running the Application

### Development Mode

To run the application in development mode with hot reload:

```bash
npm run start:dev
```

The application will start on `http://localhost:3000` by default.

### Production Mode

To build and run the application in production mode:

```bash
# Build the application
npm run build

# Start the production server
npm run start:prod
```

### Debug Mode

To run the application in debug mode:

```bash
npm run start:debug
```

## API Documentation

Once the application is running, you can access the Swagger API documentation at:

**http://localhost:3000/api**

This interactive documentation allows you to:
- View all available endpoints
- Test API calls directly from the browser
- See request/response schemas
- Understand the API structure

## Available Scripts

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

## Testing

### Unit Tests

Run unit tests:
```bash
npm run test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Run tests with coverage:
```bash
npm run test:cov
```

### End-to-End Tests

Run end-to-end tests:
```bash
npm run test:e2e
```

## API Endpoints

### Products (Read-Only)

- `GET /products` - Get all products (with filtering and pagination)
- `GET /products/:id` - Get a specific product by ID
- `GET /products/categories` - Get all product categories
- `GET /products/brands` - Get all product brands

### Query Parameters for GET /products

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)
- `search` - Search term for name, description, brand, category, or SKU
- `category` - Filter by category
- `brand` - Filter by brand
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `sortBy` - Sort field (default: createdAt)
- `sortOrder` - Sort order: asc or desc (default: desc)

## Data Storage

The application uses static JSON files for product data:

- **Location**: `data/products.json`
- **Format**: JSON array of product objects
- **Auto-creation**: The data directory and sample data are created automatically on first run
- **Read-only**: Products are fetched from static data, no modifications are allowed

## Environment Variables

You can customize the application using environment variables:

- `PORT` - Server port (default: 3000)

Example:
```bash
PORT=8080 npm run start:dev
```

## Troubleshooting

### Common Issues

1. **Port already in use:**
   - Change the port using the `PORT` environment variable
   - Or kill the process using the port

2. **Dependencies not installed:**
   - Run `npm install` in the API directory

3. **Build errors:**
   - Make sure you're using Node.js version 16 or higher
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`

4. **Data file issues:**
   - Delete the `data` directory to reset to sample data
   - The application will recreate it automatically

### Logs

The application logs important events to the console. In development mode, you'll see:
- Application startup messages
- API request logs
- Error messages
- Data persistence operations

## Development Tips

1. **Hot Reload**: Use `npm run start:dev` for automatic restart on file changes
2. **API Testing**: Use the Swagger UI at `/api` for interactive testing
3. **Data Management**: Products are stored in `data/products.json` - you can edit this file directly
4. **Testing**: Write tests in `.spec.ts` files alongside your source code

## Production Deployment

For production deployment:

1. Build the application: `npm run build`
2. Set environment variables as needed
3. Use a process manager like PM2
4. Set up reverse proxy (nginx) if needed
5. Configure proper logging and monitoring

Example PM2 configuration:
```bash
npm install -g pm2
pm2 start dist/main.js --name marketplace-api
```
