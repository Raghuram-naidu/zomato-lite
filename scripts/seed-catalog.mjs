import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

const definitions = [
  ['Amritsari Kulcha Co.', 'Punjabi', 'Model Town', '/kulcha.png'],
  ['Chaat Bazaar', 'Street Food', 'Sarabha Nagar', '/chaat.png'],
  ['The Tandoor Table', 'North Indian', 'Ferozepur Road', '/tandoori-paneer.png'],
  ['Madras Morning', 'South Indian', 'Civil Lines', '/dosa.png'],
  ['Punjabi Rasoi', 'Indian', 'BRS Nagar', '/thali.png'],
  ['Biryani & Beyond', 'Mughlai', 'Ghumar Mandi', '/biryani.png'],
  ['The Curry Leaf', 'South Indian', 'Model Town', '/dosa.png'],
  ['Spice Route Kitchen', 'North Indian', 'Sarabha Nagar', '/tandoori-paneer.png'],
  ['Naan Stop', 'Punjabi', 'Civil Lines', '/kulcha.png'],
  ['Masala Junction', 'Indian', 'BRS Nagar', '/thali.png'],
  ['Chole Chapter', 'Punjabi', 'Ghumar Mandi', '/kulcha.png'],
  ['Dilli Darbar', 'Mughlai', 'Model Town', '/biryani.png'],
  ['The Dosa Room', 'South Indian', 'Sarabha Nagar', '/dosa.png'],
  ['Tikka Town', 'North Indian', 'Civil Lines', '/tandoori-paneer.png'],
  ['Street Treats', 'Street Food', 'BRS Nagar', '/chaat.png'],
  ['Saffron Kitchen', 'Indian', 'Ghumar Mandi', '/biryani.png'],
  ['Paratha Project', 'Punjabi', 'Model Town', '/kulcha.png'],
  ['Curry & Co.', 'Indian', 'Sarabha Nagar', '/thali.png'],
  ['Idli House', 'South Indian', 'Civil Lines', '/dosa.png'],
  ['Royal Handi', 'Mughlai', 'BRS Nagar', '/biryani.png'],
  ['The Chaat Cart', 'Street Food', 'Ghumar Mandi', '/chaat.png'],
  ['Tandoori Tales', 'North Indian', 'Model Town', '/tandoori-paneer.png'],
  ['Dhaba Junction', 'Punjabi', 'Sarabha Nagar', '/kulcha.png'],
  ['Udupi Express', 'South Indian', 'Civil Lines', '/dosa.png'],
  ['The Thali Spot', 'Indian', 'BRS Nagar', '/thali.png'],
  ['Basmati House', 'Mughlai', 'Ghumar Mandi', '/biryani.png'],
  ['Mint & Masala', 'Indian', 'Model Town', '/thali.png'],
  ['Crispy Dosa Club', 'South Indian', 'Sarabha Nagar', '/dosa.png'],
  ['Kebab Courtyard', 'Mughlai', 'Civil Lines', '/tandoori-paneer.png'],
  ['Kulcha Culture', 'Punjabi', 'BRS Nagar', '/kulcha.png'],
  ['Chutney Diaries', 'Street Food', 'Ghumar Mandi', '/chaat.png'],
  ['The Spice Garden', 'Indian', 'Model Town', '/biryani.png'],
  ['Southern Tiffin', 'South Indian', 'Sarabha Nagar', '/dosa.png'],
  ['Nawabi Bites', 'Mughlai', 'Civil Lines', '/biryani.png'],
  ['Flame & Curry', 'North Indian', 'BRS Nagar', '/tandoori-paneer.png'],
  ['Amritsar Express', 'Punjabi', 'Ghumar Mandi', '/kulcha.png'],
  ['Chaat & Crunch', 'Street Food', 'Model Town', '/chaat.png'],
  ['The Sambar Bowl', 'South Indian', 'Sarabha Nagar', '/dosa.png'],
  ['Hearty Handi', 'Indian', 'Civil Lines', '/thali.png'],
  ['Dum Pukht Kitchen', 'Mughlai', 'BRS Nagar', '/biryani.png'],
  ['Tikka & Tandoor', 'North Indian', 'Ghumar Mandi', '/tandoori-paneer.png'],
  ['The Paratha Stop', 'Punjabi', 'Model Town', '/kulcha.png'],
  ['Little India Cafe', 'Indian', 'Sarabha Nagar', '/thali.png'],
  ['Filter Coffee House', 'South Indian', 'Civil Lines', '/dosa.png'],
];

const dishes = {
  Punjabi: [
    ['Amritsari kulcha with chole', 'Mains', 'Kulcha', 210, true],
    ['Paneer tikka', 'Starters', 'Tandoori', 280, true],
    ['Masala chaas', 'Beverages', 'Chaas', 90, true],
  ],
  'Street Food': [
    ['Papdi chaat', 'Snacks', 'Chaat', 150, true],
    ['Dahi bhalla', 'Snacks', 'Chaat', 140, true],
    ['Masala chai', 'Beverages', 'Tea', 70, true],
  ],
  'North Indian': [
    ['Tandoori paneer tikka', 'Starters', 'Tandoori', 290, true],
    ['Butter naan', 'Mains', 'Breads', 65, true],
    ['Chicken tikka', 'Starters', 'Tandoori', 330, false],
  ],
  'South Indian': [
    ['Masala dosa', 'Mains', 'Dosa', 190, true],
    ['Idli sambar', 'Mains', 'Idli', 140, true],
    ['Filter coffee', 'Beverages', 'Coffee', 95, true],
  ],
  Indian: [
    ['Paneer butter masala', 'Mains', 'Curry', 260, true],
    ['Dal makhani thali', 'Mains', 'Thali', 320, true],
    ['Chicken curry', 'Mains', 'Curry', 340, false],
  ],
  Mughlai: [
    ['Chicken dum biryani', 'Mains', 'Biryani', 320, false],
    ['Paneer biryani', 'Mains', 'Biryani', 270, true],
    ['Sheermal', 'Mains', 'Breads', 90, true],
  ],
};

const reviews = [
  'Fresh flavours and a lovely, relaxed meal.',
  'Good portions, friendly service, and worth a visit.',
  'The food arrived hot and tasted freshly made.',
  'A dependable neighbourhood spot with plenty to choose from.',
  'Really enjoyed the spices and the generous serving.',
  'A nice place to share a meal with friends.',
];
const reviewerNames = ['Aarav S.', 'Meera K.', 'Kabir M.', 'Riya P.', 'Dev A.', 'Ananya R.', 'Ishaan D.', 'Simran J.', 'Arjun B.', 'Tara N.'];
const originals = [
  [1, 'Indian'], [2, 'Punjabi'], [3, 'Street Food'], [4, 'North Indian'],
  [5, 'South Indian'], [6, 'Indian'], [7, 'Indian'],
];

for (const [id, cuisine] of originals) {
  for (const [itemName, category, subcategory, price, isVeg] of dishes[cuisine]) {
    await sql`
      INSERT INTO menu_items (restaurant_id, name, category, subcategory, price, is_veg)
      VALUES (${id}, ${itemName}, ${category}, ${subcategory}, ${price + (id % 4) * 10}, ${isVeg})
      ON CONFLICT (restaurant_id, name) DO UPDATE SET category = EXCLUDED.category,
        subcategory = EXCLUDED.subcategory, price = EXCLUDED.price, is_veg = EXCLUDED.is_veg
    `;
  }
}

for (let i = 0; i < definitions.length; i += 1) {
  const [name, cuisine, area, imagePath] = definitions[i];
  const id = i + 8;
  await sql`
    INSERT INTO restaurants (id, name, cuisine, area, image_path)
    VALUES (${id}, ${name}, ${cuisine}, ${area}, ${imagePath})
    ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, cuisine = EXCLUDED.cuisine,
      area = EXCLUDED.area, image_path = EXCLUDED.image_path
  `;
  for (const [itemName, category, subcategory, price, isVeg] of dishes[cuisine]) {
    await sql`
      INSERT INTO menu_items (restaurant_id, name, category, subcategory, price, is_veg)
      VALUES (${id}, ${itemName}, ${category}, ${subcategory}, ${price + (id % 4) * 10}, ${isVeg})
      ON CONFLICT (restaurant_id, name) DO UPDATE SET category = EXCLUDED.category,
        subcategory = EXCLUDED.subcategory, price = EXCLUDED.price, is_veg = EXCLUDED.is_veg
    `;
  }
  for (let j = 0; j < 2; j += 1) {
    await sql`
      INSERT INTO reviews (restaurant_id, rating, comment, reviewer_username)
      SELECT ${id}, ${j === 0 ? 5 : 4}, ${reviews[(i + j) % reviews.length]}, ${reviewerNames[(i + j) % reviewerNames.length]}
      WHERE NOT EXISTS (SELECT 1 FROM reviews WHERE restaurant_id = ${id} AND comment = ${reviews[(i + j) % reviews.length]})
    `;
  }
}

await sql`UPDATE reviews SET reviewer_username = CASE MOD(id, 10)
  WHEN 0 THEN 'Aarav S.' WHEN 1 THEN 'Meera K.' WHEN 2 THEN 'Kabir M.' WHEN 3 THEN 'Riya P.'
  WHEN 4 THEN 'Dev A.' WHEN 5 THEN 'Ananya R.' WHEN 6 THEN 'Ishaan D.' WHEN 7 THEN 'Simran J.'
  WHEN 8 THEN 'Arjun B.' ELSE 'Tara N.' END
  WHERE reviewer_username IS NULL`;

await sql`SELECT setval(pg_get_serial_sequence('restaurants', 'id'), GREATEST((SELECT COALESCE(MAX(id), 1) FROM restaurants), 1), true)`;
await sql`SELECT setval(pg_get_serial_sequence('reviews', 'id'), GREATEST((SELECT COALESCE(MAX(id), 1) FROM reviews), 1), true)`;

