# FreshCart API Documentation

> This file organizes the API information available in the project's retrieved reference. It is **not a verified complete copy** of the published Postman documentation. Operations explicitly marked unverified must be checked in Postman before implementation.

## Sources and base configuration

- Published Postman documentation: <https://documenter.getpostman.com/view/5709532/2s93JqTRWN>
- API base URL: `https://ecommerce.routemisr.com`
- API versions used by documented operations: `/api/v1` and `/api/v2`
- Content type: `application/json`
- Authentication: most protected operations use a request header named `token` with the user's token. Follow each endpoint's definition; do not assume Bearer authorization.

Example protected request header:

```http
token: YOUR_AUTH_TOKEN
Content-Type: application/json
```

Never hardcode credentials or tokens.

## Endpoint index

| Feature | Method | Endpoint | Purpose | Auth |
|---|---|---|---|---|
| Categories | GET | `/api/v1/categories` | List categories | Not specified |
| Categories | GET | `/api/v1/categories/:id` | Get a category | Not specified |
| Categories | GET | `/api/v1/categories/:categoryId/subcategories` | List a category's subcategories | Not specified |
| Subcategories | GET | `/api/v1/subcategories` | List subcategories | Not specified |
| Subcategories | GET | `/api/v1/subcategories/:id` | Get a subcategory | Not specified |
| Brands | GET | `/api/v1/brands` | List brands | Not specified |
| Brands | GET | `/api/v1/brands/:id` | Get a brand | Not specified |
| Products | GET | `/api/v1/products` | List products | Not specified |
| Products | GET | `/api/v1/products/:id` | Get a product | Not specified |
| Authentication | POST | `/api/v1/auth/signup` | Register | No |
| Authentication | POST | `/api/v1/auth/signin` | Sign in | No |
| Authentication | POST | `/api/v1/auth/forgotPasswords` | Start password reset | No |
| Authentication | POST | `/api/v1/auth/verifyResetCode` | Verify reset code | No |
| Authentication | PUT | `/api/v1/auth/resetPassword` | Set a new password | No |
| Authentication | GET | `/api/v1/auth/verifyToken` | Verify a token | Yes (`token`) |
| Users | PUT | `/api/v1/users/changeMyPassword` | Change signed-in user's password | Yes |
| Users | PUT | `/api/v1/users/updateMe/` | Update signed-in user's profile | Yes |
| Users | GET | `/api/v1/users` | List users | Not specified |
| Wishlist | POST | `/api/v1/wishlist` | Add a product | Yes |
| Wishlist | DELETE | `/api/v1/wishlist/:productId` | Remove a product | Yes |
| Wishlist | GET | `/api/v1/wishlist` | Get signed-in user's wishlist | Yes |
| Addresses | POST | `/api/v1/addresses` | Add an address | Yes |
| Addresses | DELETE | `/api/v1/addresses/:addressId` | Remove an address | Yes |
| Addresses | GET | `/api/v1/addresses/:addressId` | Get an address | Yes |
| Addresses | GET | `/api/v1/addresses` | List signed-in user's addresses | Yes |
| Cart | POST | `/api/v2/cart` | Add a product to cart | Yes |
| Reviews | GET | `/api/v1/reviews/:reviewId` | Get a review | Not specified |
| Reviews | PUT | `/api/v1/reviews/:reviewId` | Update a review | Yes (owner) |
| Reviews | DELETE | `/api/v1/reviews/:reviewId` | Delete a review | Yes (owner/admin) |
| Orders | POST | `/api/v2/orders/:cartId` | Create cash order from cart | Yes |

"Not specified" means the retrieved reference does not establish the auth requirement; verify the live request definition.

## Catalog endpoints

### Categories

- `GET /api/v1/categories` — supported documented query parameters: `limit`, `page`, `keyword`.
- `GET /api/v1/categories/:id`
- `GET /api/v1/categories/:categoryId/subcategories`

### Subcategories

- `GET /api/v1/subcategories` — documented query parameter: `limit`.
- `GET /api/v1/subcategories/:id`

### Brands

- `GET /api/v1/brands` — documented query parameters: `limit`, `keyword`.
- `GET /api/v1/brands/:id`

### Products

- `GET /api/v1/products` — listing supports:
  - Pagination: `limit`, `page`
  - Sorting: `sort` (example `-price`)
  - Field selection: `fields` (example `title,price`)
  - Search: `keyword`
  - Filters: `price[gte]`, `price[lte]`, `brand`, `category[in]` (repeatable for multiple category IDs)
- `GET /api/v1/products/:id` — get one product.

Examples:

```http
GET /api/v1/products?limit=20&page=1&sort=-price
GET /api/v1/products?price[gte]=100&price[lte]=500&keyword=new
```

Preserve query parameters and encode values correctly when constructing URLs.

## Authentication and account endpoints

### Signup — `POST /api/v1/auth/signup`

```json
{
  "name": "User Name",
  "email": "user@example.com",
  "password": "Password123",
  "rePassword": "Password123",
  "phone": "01000000000"
}
```

### Sign in — `POST /api/v1/auth/signin`

```json
{
  "email": "user@example.com",
  "password": "Password123"
}
```

### Forgot password — `POST /api/v1/auth/forgotPasswords`

```json
{
  "email": "user@example.com"
}
```

### Verify reset code — `POST /api/v1/auth/verifyResetCode`

```json
{
  "resetCode": "535863"
}
```

### Reset password — `PUT /api/v1/auth/resetPassword`

```json
{
  "email": "user@example.com",
  "newPassword": "NewPassword123"
}
```

### Verify token — `GET /api/v1/auth/verifyToken`

Send the `token` header. The local reference does not include a response schema.

### Change password — `PUT /api/v1/users/changeMyPassword`

Authenticated request body:

```json
{
  "currentPassword": "OldPassword123",
  "password": "NewPassword123",
  "rePassword": "NewPassword123"
}
```

### Update profile — `PUT /api/v1/users/updateMe/`

Authenticated request body:

```json
{
  "name": "Updated Name",
  "email": "updated@example.com",
  "phone": "01000000000"
}
```

### List users — `GET /api/v1/users`

Documented query parameters: `limit`, `keyword`.

## Wishlist and addresses

### Wishlist

All listed wishlist operations require authentication.

`POST /api/v1/wishlist` request body:

```json
{
  "productId": "PRODUCT_ID"
}
```

- `DELETE /api/v1/wishlist/:productId` — product ID is in the URL.
- `GET /api/v1/wishlist` — gets the current user's wishlist.

### Addresses

All listed address operations require authentication.

`POST /api/v1/addresses` request body:

```json
{
  "name": "Home",
  "details": "Home details",
  "phone": "01000000000",
  "city": "Cairo"
}
```

- `GET /api/v1/addresses` — list the current user's addresses.
- `GET /api/v1/addresses/:addressId` — get an address by ID.
- `DELETE /api/v1/addresses/:addressId` — remove an address by ID.

## Cart

### Add product — `POST /api/v2/cart`

Authenticated; send `token` and JSON content-type headers.

```json
{
  "productId": "PRODUCT_ID"
}
```

The local reference confirms this operation only. It mentions Cart and Cart (v2) sections but does not confirm the remaining cart operations; inspect their Postman definitions before implementing them.

## Reviews

- `GET /api/v1/reviews/:reviewId` — get a review by ID.
- `PUT /api/v1/reviews/:reviewId` — update a review (owner only; authenticated).
- `DELETE /api/v1/reviews/:reviewId` — delete a review (owner/admin; authenticated).

Update request body:

```json
{
  "review": "Updated review",
  "rating": 4
}
```

The retrieved reference does not establish review creation or list endpoints. Do not infer them.

## Orders

### Create cash order — `POST /api/v2/orders/:cartId`

Authenticated. The documented body is:

```json
{
  "shippingAddress": {
    "details": "Test address",
    "phone": "01000000000",
    "city": "Cairo",
    "postalCode": "12345"
  }
}
```

The retrieved definition confirms cash checkout only. Online payment and order-history endpoints are not established by this reference.

## Integration notes

- Keep external API calls in reusable services organized by feature, following the existing project architecture.
- Use a shared API client for base URL, headers, JSON serialization/parsing, errors, auth token handling, and query parameters.
- Type request and response data from the actual documentation or observed responses; the local reference does not provide complete response schemas.
- Use the documented API version for each operation.
- Do not assume the backend uses cookies. Inspect the login response before deciding how to store a token; never expose secret environment variables or hardcode credentials.
- Protect authenticated actions and validate inputs. Treat token expiry and invalid-token responses deliberately.
- Prefer server actions for suitable user-triggered mutations and appropriate server/client fetching for reads. Avoid route handlers that only proxy every request.
- Inspect existing services and code before adding integrations; preserve the UI and avoid duplicate implementations.

## Items to verify in the live Postman documentation

1. Complete Cart and Cart (v2) operations, request bodies, and responses.
2. Review list/create operations and full review schemas.
3. Order history and payment methods beyond cash checkout.
4. Response envelopes, error shapes, status codes, and auth requirements not included above.
5. Exact query parameters and request/response schemas for each endpoint before relying on them in production code.
