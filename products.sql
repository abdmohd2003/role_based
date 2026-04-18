-- create products table
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  image TEXT NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  offerPrice NUMERIC(10,2) NOT NULL
);
INSERT INTO products (title, image, price, offerPrice)
VALUES
('MacBook Air M2', 'https://example.com/macbook-air.png', 119999.00, 109999.00),
('iPad Pro 12.9', 'https://example.com/ipad-pro.png', 99999.00, 92999.00),
('Samsung Galaxy S24', 'https://example.com/galaxy-s24.png', 74999.00, 69999.00),
('Sony WH-1000XM5 Headphones', 'https://example.com/sony-headphones.png', 34999.00, 29999.00),
('Dell XPS 13', 'https://example.com/dell-xps.png', 124999.00, 114999.00),
('HP Spectre x360', 'https://example.com/hp-spectre.png', 134999.00, 124999.00),
('OnePlus 12', 'https://example.com/oneplus-12.png', 64999.00, 59999.00),
('Nothing Phone 2', 'https://example.com/nothing-phone.png', 44999.00, 41999.00),
('JBL Flip 6 Speaker', 'https://example.com/jbl-flip.png', 11999.00, 9999.00),
('Canon EOS R50 Camera', 'https://example.com/canon-r50.png', 89999.00, 84999.00);