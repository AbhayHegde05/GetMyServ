-- Fictional listings. Prices are starting amounts in whole Indian rupees.
CREATE TABLE providers (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  city TEXT NOT NULL,
  rating REAL NOT NULL CHECK (rating BETWEEN 0 AND 5),
  reviews INTEGER NOT NULL,
  price INTEGER NOT NULL,
  description TEXT NOT NULL
);

INSERT INTO providers (id, name, category, city, rating, reviews, price, description) VALUES
(1, 'Spark & Shine', 'Cleaning', 'Bengaluru', 4.9, 128, 499, 'Deep cleaning for kitchens, bathrooms and full homes.'),
(2, 'Volt Works', 'Electrical', 'Mysuru', 4.8, 96, 249, 'Switch repairs, light fitting and fan installation.'),
(3, 'BlueDrop', 'Plumbing', 'Bengaluru', 4.7, 84, 299, 'Leaking taps, blocked drains and pipe repairs.'),
(4, 'Oak & Grain', 'Carpentry', 'Hubballi', 4.9, 115, 399, 'Custom shelves, door fitting and furniture repairs.'),
(5, 'Chill Point', 'AC Repair', 'Mysuru', 4.6, 68, 599, 'AC servicing, filter cleaning and cooling diagnostics.'),
(6, 'Colour Nest', 'Painting', 'Mangaluru', 4.8, 103, 999, 'Interior painting, wall touch-ups and texture finishes.'),
(7, 'Fresh Floor', 'Cleaning', 'Mysuru', 4.7, 56, 349, 'Floor polishing, carpet care and sofa cleaning.'),
(8, 'Switch On', 'Electrical', 'Bengaluru', 4.6, 72, 199, 'Home wiring checks, sockets and appliance connections.'),
(9, 'Flow Fix', 'Plumbing', 'Hubballi', 4.8, 91, 349, 'Shower installation and water tank maintenance.'),
(10, 'Woodline', 'Carpentry', 'Bengaluru', 4.7, 64, 449, 'Wardrobe assembly, drawer repairs and new hinges.');
