
CREATE TABLE IF NOT EXISTS userinfo (
    id SERIAL PRIMARY KEY,
    firstname VARCHAR(100),
    lastname VARCHAR(100),
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    address VARCHAR(500)
);

CREATE TABLE IF NOT EXISTS user_cart (
    id SERIAL PRIMARY KEY,
    email VARCHAR(100),
    product_id INT,
    quantity INT
);
