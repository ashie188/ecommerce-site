import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import axios from "axios";
import pg from "pg";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

/*const db = new pg.Client({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});
db.connect()
  .then(() => {
    console.log(" Connected to PostgreSQL");
    createTables(); 
  })
  .catch(err => console.error(" PostgreSQL connection error:", err));
*/

const createTables = async () => {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS userinfo (
        id SERIAL PRIMARY KEY NOT NULL,
        firstname VARCHAR(100),
        lastname VARCHAR(100),
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(100) NOT NULL,
        address VARCHAR(500)
      );
    `);

    await db.query(`
      CREATE TABLE IF NOT EXISTS user_cart (
        id SERIAL PRIMARY KEY,
        email VARCHAR(100),
        product_id INT,
        quantity INT
      );
    `);

    console.log("✅ Tables created successfully");
  } catch (error) {
    console.error("❌ Error creating tables:", error.message);
  }
};

const db = new pg.Client({
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT),
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
});

app.get("/", async (req, res) => {
  try {
    console.log("inside get of the / route and calling the dummyjson api");
    const skip = Math.floor(Math.random() * 90);
    const result = await axios.get(
      `https://dummyjson.com/products?limit=100&skip=${skip}`,
    );
    res.json(result.data);
  } catch (error) {
    console.log("Error is: " + error);
    res.json(error);
  }
});

app.get("/products/:id", async (req, res) => {
  try {
    console.log("inside get of the /product/id");
    const id = req.params.id;
    const response = await axios.get(`https://dummyjson.com/products/${id}`);
    res.json(response.data);
  } catch (error) {
    res.json(error);
  }
});

app.get("/products/category/:type", async (req, res) => {
  try {
    console.log("inside /products category");
    const type = req.params.type;
    const result = await axios.get(
      `https://dummyjson.com/products/category/${type}`,
    );
    res.json(result.data.products);
  } catch (error) {
    res.json(error);
  }
});

app.post("/post/register", async (req, res) => {
  try {
    console.log("inside /post /register route");
    await db.query(
      "INSERT INTO userinfo (firstname,lastname,email,password) VALUES($1,$2,$3,$4)",
      [req.body.fname, req.body.lname, req.body.email, req.body.password],
    );
    res.json("updated user profile kindly login");
  } catch (error) {
    console.log("printing error", error);
    res.json(error);
  }
});

app.post("/post/login", async (req, res) => {
  try {
    console.log("inside /post /login route");
    const email = req.body.email;
    const password = req.body.password;
    const response = await db.query(
      `SELECT * FROM userinfo WHERE email=$1 AND password=$2`,
      [email, password],
    );
    console.log("the response is", response.rows);

    res.json(response.rows);
  } catch (error) {
    res.json(error);
  }
});

app.post("/post/cart", async (req, res) => {
  try {
    console.log("inside /post /cart");
    const [user] = req.body[0];
    const id = req.body[1];
    await db.query("INSERT INTO user_cart(email,product_id) VALUES ($1,$2)", [
      user.email,
      id,
    ]);
    res.json("Added the userinfo");
  } catch (error) {
    console.log("printing error", error);
    res.json(error);
  }
});

app.post("/get/cart", async (req, res) => {
  try {
    console.log("inside /get/cart");
    console.log(req.body);
    if (req.body.length > 0) {
      const response = await db.query(
        "SELECT product_id FROM user_cart WHERE email=$1",
        [req.body[0].email],
      );
      const cartItems = response.rows;
      const productIds = cartItems.map((item) => item.product_id);
      res.json(productIds);
    } else {
      res.json("make the user login");
    }
  } catch (error) {
    console.log(error);
  }
});

async function startServer() {
  try {
    await db.connect();
    console.log("Connected to local PostgreSQL");

    await createTables();

    app.listen(port, () => {
      console.log(`Backend running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start backend:", error.message);
    process.exit(1);
  }
}

startServer();
//https://dummyjson.com/products/5
