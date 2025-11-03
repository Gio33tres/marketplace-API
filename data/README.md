# Product Data Files

This directory contains the JSON files that serve as the "database" for the marketplace backend API.

## Files

### `products.json`
This is the main data file that the API reads from. It contains an array of product objects with the following structure:

```json
{
  "id": "string",           // Unique product identifier
  "name": "string",         // Product name
  "description": "string",  // Product description
  "price": "number",        // Product price
  "category": "string",     // Product category
  "brand": "string",        // Product brand
  "sku": "string",          // Stock Keeping Unit
  "stock": "number",        // Available quantity
  "images": ["string"],     // Array of image URLs
  "specifications": {},     // Object with product specifications
  "isActive": "boolean",    // Product availability status
  "rating": "number",       // Average rating (0-5)
  "reviewCount": "number",  // Number of reviews
  "createdAt": "string",    // Creation timestamp (ISO format)
  "updatedAt": "string"     // Last update timestamp (ISO format)
}
```

### `sample-products.json`
This file contains a more comprehensive set of sample products for testing and development purposes.

## Categories Available

The sample data includes products from the following categories:
- **Electronics**: Smartphones, tablets, laptops
- **Computers**: Laptops, desktops
- **Audio**: Headphones, earbuds
- **Fashion**: Shoes, clothing
- **Books**: Novels, textbooks
- **Photography**: Cameras, lenses

## Brands Available

- Apple
- Samsung
- Dell
- Sony
- Nike
- Adidas
- Canon
- HP
- Penguin Classics
- Signet Classics

## Price Ranges

Products range from $12.99 (books) to $3,899.99 (professional cameras), providing a good variety for testing price filtering.

## Usage

The API automatically reads from `products.json` when the application starts. You can:

1. **Modify the data**: Edit `products.json` directly to add, remove, or modify products
2. **Use sample data**: Copy from `sample-products.json` to `products.json` for more comprehensive testing
3. **Create your own**: Add your own products following the JSON structure above

## Filtering Examples

With the current data, you can test these filters:

```bash
# Filter by category
GET /products?category=Electronics

# Filter by brand
GET /products?brand=Apple

# Filter by price range
GET /products?minPrice=100&maxPrice=1000

# Search for specific products
GET /products?search=iPhone

# Combine filters
GET /products?category=Electronics&brand=Apple&minPrice=500&maxPrice=1500
```

## Data Structure Notes

- **ID**: Must be unique strings
- **Price**: Numbers (can include decimals)
- **Stock**: Non-negative integers
- **Rating**: Numbers between 0 and 5
- **Images**: Array of URL strings
- **Specifications**: Flexible object that can contain any key-value pairs
- **Timestamps**: ISO 8601 format strings

## Adding New Products

To add a new product, simply add a new object to the array in `products.json`:

```json
{
  "id": "16",
  "name": "Your Product Name",
  "description": "Product description",
  "price": 99.99,
  "category": "Your Category",
  "brand": "Your Brand",
  "sku": "YOUR-SKU-001",
  "stock": 50,
  "images": ["https://example.com/image1.jpg"],
  "specifications": {
    "color": "Blue",
    "size": "Medium"
  },
  "isActive": true,
  "rating": 4.5,
  "reviewCount": 10,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

The API will automatically pick up the changes when you restart the application or when the data is reloaded.
