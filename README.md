# CodeVector Backend Take-Home Task

## Overview

This project is a backend service built for the CodeVector internship assignment. It allows users to browse a large product catalog (~200,000 products), filter products by category, and paginate through results efficiently.

The application is designed to handle large datasets while maintaining fast query performance and consistent pagination.

---

## Tech Stack

* Node.js
* Express.js
* PostgreSQL
* Neon Database
* Faker.js (for data generation)

---

## Features

* Generate and store 200,000 products
* Browse products sorted by newest first
* Filter products by category
* Cursor-based pagination
* Optimized database indexes
* Fast queries on large datasets

---

## Database Schema

### Products Table

| Column     | Type          |
| ---------- | ------------- |
| id         | BIGSERIAL     |
| name       | VARCHAR(255)  |
| category   | VARCHAR(100)  |
| price      | NUMERIC(10,2) |
| created_at | TIMESTAMP     |
| updated_at | TIMESTAMP     |

---

## Indexes

### Pagination Index

```sql
CREATE INDEX idx_products_updated_id
ON products(updated_at DESC, id DESC);
```

### Category Filter Index

```sql
CREATE INDEX idx_products_category
ON products(category);
```

These indexes improve query performance and ensure efficient pagination and filtering.

---

## Pagination Strategy

This project uses **cursor-based pagination** instead of OFFSET pagination.

### Why Cursor Pagination?

OFFSET pagination becomes slower as the dataset grows because the database must skip records before returning results.

Cursor pagination:

* Scales efficiently for large datasets
* Uses indexed columns (`updated_at`, `id`)
* Prevents duplicate and missing records while browsing
* Provides consistent ordering

Products are ordered by:

```sql
ORDER BY updated_at DESC, id DESC
```

---

## API Endpoints

### Get Products

```http
GET /products
```

### Get Products with Limit

```http
GET /products?limit=20
```

### Filter by Category

```http
GET /products?category=Electronics
```

### Cursor Pagination

```http
GET /products?cursor_time=<timestamp>&cursor_id=<id>
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd codevector-task
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000
DATABASE_URL=YOUR_DATABASE_URL
```

Start the server:

```bash
npm run dev
```

---

## Seed Database

Generate 200,000 products:

```bash
npm run seed
```

---

## Future Improvements

* API validation
* Automated testing
* Docker support
* Snapshot-based pagination consistency
* Rate limiting
* Caching

---

## AI Usage

AI tools were used to assist with:

* Project planning
* Database schema design
* Cursor pagination implementation
* Documentation

All generated code was reviewed, tested, and modified where necessary before use.
