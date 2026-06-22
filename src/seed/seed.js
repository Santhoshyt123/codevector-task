const { faker } = require("@faker-js/faker");
const pool = require("../db");

const categories = [
  "Electronics",
  "Books",
  "Fashion",
  "Sports",
  "Home",
  "Toys",
];

async function seed() {
  try {
    const batchSize = 5000;
    const totalProducts = 200000;

    for (let i = 0; i < totalProducts; i += batchSize) {
      const values = [];

      for (let j = 0; j < batchSize; j++) {
        const date = faker.date.recent({ days: 365 });

        values.push(
          `(
            '${faker.commerce.productName().replace(/'/g, "''")}',
            '${faker.helpers.arrayElement(categories)}',
            ${faker.commerce.price()},
            '${date.toISOString()}',
            '${date.toISOString()}'
          )`
        );
      }

      const query = `
        INSERT INTO products
        (name, category, price, created_at, updated_at)
        VALUES ${values.join(",")}
      `;

      await pool.query(query);

      console.log(
        `Inserted ${Math.min(i + batchSize, totalProducts)} products`
      );
    }

    console.log("Seeding completed!");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();