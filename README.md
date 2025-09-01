# Express_II API Documentation

## Base URL

```
http://localhost:<PORT>/
```

Replace `<PORT>` with the value in your `.env` file (e.g., 3000).

---

## Root Route

- **GET /**
  - Returns a status message that the server is running.
  - **Response:**
    ```json
    { "message": "Server is running." }
    ```

---

## Product Routes

All product routes are prefixed with `/products`.

### 1. Add Product

- **POST /products/add**
  - Adds a new product.
  - **Body Parameters (JSON):**
    - `name` (string, required)
    - `price` (number, required)
    - `condition` (string, required)
    - `freeShipping` (boolean, optional)
  - **Response:**
    ```json
    { "message": "Product added!" }
    ```

### 2. Get All Products

- **GET /products/all**
  - Returns all products.
  - **Response:**
    ```json
    { "success": true, "data": [ ...products ] }
    ```

### 3. Get Product by ID

- **POST /products/:id**
  - Returns a message for a specific product by its numeric ID.
  - **URL Parameter:**
    - `id` (number)
  - **Response:**
    ```json
    { "message": "Product added!" }
    ```

---

## Error Handling

- Any undefined route returns:
  ```json
  {
    "error": true,
    "message": "Route not found on API. Please read the documentations to see implemented routes."
  }
  ```

---

## Notes

- All requests and responses use JSON.
- Make sure to set the correct `Content-Type: application/json` header for POST requests.
- The product data is stored in `data/product.json`.
