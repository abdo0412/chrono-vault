-- ============================================
-- Watch Products Catalog - Database Setup
-- ============================================

CREATE DATABASE IF NOT EXISTS watch_catalog;
USE watch_catalog;

-- Products table
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed data (optional - for testing)
INSERT INTO products (name, description, price, image_url) VALUES
(
    'Rolex Submariner',
    'Iconic diving watch with a unidirectional rotatable bezel, waterproof to 300 meters. Features a self-winding mechanical movement and Oystersteel case.',
    8950.00,
    'https://images.unsplash.com/photo-1622434641406-a158123450f9?w=400'
),
(
    'Omega Speedmaster',
    'The legendary Moonwatch, first watch worn on the lunar surface. Manual-winding chronograph with hesalite crystal and stainless steel case.',
    6350.00,
    'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=400'
),
(
    'Casio G-Shock DW5600',
    'Rugged digital watch built to resist shocks and vibrations. Features 200m water resistance, stopwatch, countdown timer, and electroluminescent backlight.',
    79.99,
    'https://images.unsplash.com/photo-1595520407624-66b24f015830?w=400'
),
(
    'Seiko Presage Cocktail Time',
    'Elegant dress watch inspired by cocktail culture. Features a textured dial, automatic movement with 41-hour power reserve, and Hardlex crystal.',
    425.00,
    'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=400'
),
(
    'TAG Heuer Carrera',
    'Motorsport-inspired chronograph with a refined design. Automatic calibre movement, sapphire crystal, and 100m water resistance.',
    5250.00,
    'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400'
);
