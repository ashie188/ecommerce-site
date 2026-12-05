import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import axios from "axios";
import bcrypt from "bcrypt";
import pg from "pg";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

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
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DB_SSL === "true"
    ? { rejectUnauthorized: false }
    : false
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
    console.log("inside /products/:id");

    const { id } = req.params;

    if (!id || isNaN(Number(id)) || Number(id) <= 0) {
      return res.status(400).json({
        message: "Invalid product ID"
      });
    }

    const response = await axios.get(
      `https://dummyjson.com/products/${id}`
    );

    return res.status(200).json(response.data);

  } catch (error) {
    console.log("Product fetching error:", error.message);

    return res.status(error.response?.status || 500).json({
      message: "Failed to fetch product"
    });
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
    console.log("inside /post/register route");

    const { fname, lname, email, password } = req.body;

    // Basic validation
    if (!fname || !lname || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    // Check if email already exists
    const existingUser = await db.query(
      "SELECT id FROM userinfo WHERE email=$1",
      [cleanEmail]
    );

    if (existingUser.rows.length > 0) {
      return res.status(409).json({
        message: "Email already registered. Please login."
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user into PostgreSQL
    await db.query(
      `INSERT INTO userinfo (firstname, lastname, email, password)
       VALUES ($1, $2, $3, $4)`,
      [fname.trim(), lname.trim(), cleanEmail, hashedPassword]
    );

    return res.status(201).json({
      message: "Registration successful. Kindly login."
    });

  } catch (error) {
    console.log("Registration error:", error);

    if (error.code === "23505") {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    return res.status(500).json({
      message: "Something went wrong during registration"
    });
  }
});


app.post("/post/login", async (req, res) => {
  try {
    console.log("inside /post/login route");

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    // Find user using email
    const response = await db.query(
      "SELECT * FROM userinfo WHERE email=$1",
      [cleanEmail]
    );

    if (response.rows.length === 0) {
      return res.json([]);
    }

    const user = response.rows[0];

    // Compare entered password with stored hash
    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.json([]);
    }

    // Remove password before sending user details
    const { password: userPassword, ...userData } = user;

    console.log("User logged in successfully");

    return res.json([userData]);

  } catch (error) {
    console.log("Login error:", error);

    return res.status(500).json({
      message: "Something went wrong during login"
    });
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

    const user = req.body;

    if (!user || user.length === 0 || !user[0].email) {
      return res.status(401).json({
        message: "Please login first"
      });
    }

    const response = await db.query(
      "SELECT product_id FROM user_cart WHERE email=$1",
      [user[0].email]
    );

    const productIds = response.rows.map((item) => item.product_id);

    return res.status(200).json(productIds);

  } catch (error) {
    console.log("Cart fetching error:", error.message);

    return res.status(500).json({
      message: "Failed to fetch cart"
    });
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
