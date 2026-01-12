-- ======================================
-- DATABASE: banhang (FULL VERSION)
-- ======================================

DROP DATABASE IF EXISTS banhang;
CREATE DATABASE banhang
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE banhang;

-- ======================================
-- USERS (ADMIN + CUSTOMER)
-- ======================================
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin','customer') DEFAULT 'customer',
    total_spent INT DEFAULT 0,
    loyalty_points INT DEFAULT 0,
    membership_level ENUM('normal','silver','gold','vip') DEFAULT 'normal',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ======================================
-- CATEGORIES
-- ======================================
CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ======================================
-- PRODUCTS
-- ======================================
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE,
    price INT NOT NULL,
    sale_price INT DEFAULT NULL,
    image VARCHAR(255),
    description TEXT,
    stock INT DEFAULT 0,
    status TINYINT DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id)
        REFERENCES categories(id)
        ON DELETE SET NULL
);

-- ======================================
-- PRODUCT IMAGES
-- ======================================
CREATE TABLE product_images (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    image VARCHAR(255) NOT NULL,
    FOREIGN KEY (product_id)
        REFERENCES products(id)
        ON DELETE CASCADE
);

-- ======================================
-- COUPONS / VOUCHERS
-- ======================================
CREATE TABLE coupons (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) UNIQUE NOT NULL,
    discount_type ENUM('percent','fixed') NOT NULL,
    discount_value INT NOT NULL,
    min_order_value INT DEFAULT 0,
    max_discount INT DEFAULT NULL,
    quantity INT DEFAULT 0,
    used INT DEFAULT 0,
    start_date DATETIME,
    end_date DATETIME,
    status TINYINT DEFAULT 1
);

-- ======================================
-- ORDERS
-- ======================================
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    coupon_id INT DEFAULT NULL,
    customer_name VARCHAR(255),
    phone VARCHAR(20),
    address VARCHAR(255),
    note TEXT,
    total_price INT NOT NULL,
    discount INT DEFAULT 0,
    final_price INT NOT NULL,
    status ENUM(
        'pending','confirmed','shipping',
        'completed','cancelled'
    ) DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE SET NULL,
    FOREIGN KEY (coupon_id)
        REFERENCES coupons(id)
        ON DELETE SET NULL
);

-- ======================================
-- ORDER ITEMS
-- ======================================
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    price INT NOT NULL,
    quantity INT NOT NULL,
    FOREIGN KEY (order_id)
        REFERENCES orders(id)
        ON DELETE CASCADE,
    FOREIGN KEY (product_id)
        REFERENCES products(id)
);

-- ======================================
-- PAYMENTS
-- ======================================
CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    method ENUM('cod','vnpay','momo') DEFAULT 'cod',
    amount INT NOT NULL,
    status ENUM('pending','paid','failed') DEFAULT 'pending',
    transaction_code VARCHAR(255),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id)
        REFERENCES orders(id)
        ON DELETE CASCADE
);

-- ======================================
-- POSTS / NEWS / PROMOTION ARTICLES
-- ======================================
CREATE TABLE posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE,
    image VARCHAR(255),
    summary TEXT,
    content LONGTEXT,
    type ENUM('news','promotion') DEFAULT 'news',
    status TINYINT DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ======================================
-- SAMPLE DATA
-- ======================================

-- ADMIN
INSERT INTO users (name, email, password, role)
VALUES ('Admin', 'admin@shop.com', '123456', 'admin');

-- CATEGORIES
INSERT INTO categories (name, slug) VALUES
('Áo nam','ao-nam'),
('Giày dép','giay-dep');

-- PRODUCTS
INSERT INTO products
(category_id, name, slug, price, image, description, stock)
VALUES
(1,'Áo thun cotton','ao-thun-cotton',150000,'ao1.jpg','Áo cotton 100%',100),
(2,'Giày sneaker','giay-sneaker',750000,'giay1.jpg','Giày thể thao',50);

-- COUPONS
INSERT INTO coupons
(code, discount_type, discount_value, min_order_value, quantity)
VALUES
('SALE10','percent',10,300000,100),
('GIAM50K','fixed',50000,500000,50);

-- POSTS
INSERT INTO posts
(title, slug, summary, content, type)
VALUES
('Khai trương cửa hàng','khai-truong','Giảm giá khai trương',
'Giảm giá lên đến 30% cho toàn bộ sản phẩm','promotion');
