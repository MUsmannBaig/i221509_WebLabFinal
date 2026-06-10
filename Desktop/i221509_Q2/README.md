# Library Management System - Backend

A complete backend for a Library Management System built with Node.js, Express, and MongoDB. It includes role-based access control using JWTs.

## Features & Roles
- **Members**: Can register, update profile, view catalog, borrow books, view own history, return and renew books.
- **Librarians**: Can add/update catalog items, view overdue borrowings, and view all members.
- **Admin**: Can delete books and suspend/activate members.

## Prerequisites
- Node.js installed
- MongoDB running locally (`mongodb://127.0.0.1:27017/library-system`)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Seed initial Admin and Librarian accounts:
   ```bash
   node seed.js
   ```
   This will create:
   - **Admin**: `admin@library.com` / `Admin@1234`
   - **Librarian**: `librarian@library.com` / `Lib@1234`

3. Start the Server (runs on Port `5000`):
   ```bash
   node server.js
   ```

## Testing Endpoints
You can use Postman or Thunder Client to test the endpoints on `http://localhost:5000`.

### Auth Flow
1. **Login** (`POST /api/auth/login`) using the credentials from the seed script above.
2. In the response, you will receive a `token`.
3. For all protected endpoints, go to your HTTP client's **Headers** section and add:
   - `Authorization: Bearer <your_token>`

Or, if you want to test the member flow:
1. **Register** a new member (`POST /api/auth/register`) and you will receive a token.
2. Use this token for member-specific endpoints like `/api/borrow`.
