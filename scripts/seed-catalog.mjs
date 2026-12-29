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
const imageCounts = { biryani: 81, burger: 87, 'butter-chicken': 22, dessert: 36, dosa: 83, idly: 77, pasta: 34, pizza: 95, rice: 35, samosa: 22 };
const imageIndexes = Object.fromEntries(Object.keys(imageCounts).map((category) => [category, 0]));
const imageFallbacks = {
  biryani: ['biryani', 'rice', 'butter-chicken'],
  dosa: ['dosa', 'idly', 'rice'],
  idly: ['idly', 'dosa', 'rice'],
  samosa: ['samosa', 'rice', 'biryani'],
  'butter-chicken': ['butter-chicken', 'biryani', 'rice'],
  dessert: ['dessert', 'rice'],
  rice: ['rice', 'biryani', 'butter-chicken'],
};
function preferredImageCategory(name, cuisine) {
  const value = `${name} ${cuisine}`.toLowerCase();
  if (/burrito|wrap/.test(value)) return 'burger';
  if (/biryani|basmati|dum/.test(value)) return 'biryani';
  if (/dosa/.test(value)) return 'dosa';
  if (/idli|sambar/.test(value)) return 'idly';
  if (/chaat|dahi bhalla|samosa/.test(value)) return 'samosa';
  if (/paneer tikka|chicken tikka|tandoori|curry|paneer butter/.test(value)) return 'butter-chicken';
  if (/kulcha|naan|paratha|sheermal/.test(value)) return 'samosa';
  if (/chai|chaas|coffee/.test(value)) return 'dessert';
  if (/dal makhani|thali|rice/.test(value)) return 'rice';
  if (/mughlai|handi/.test(value)) return 'biryani';
  if (/street food/.test(value)) return 'samosa';
  if (/south indian/.test(value)) return 'dosa';
  if (/punjabi/.test(value)) return 'samosa';
  if (/north indian/.test(value)) return 'butter-chicken';
  if (/pasta/.test(value)) return 'pasta';
  if (/burger/.test(value)) return 'burger';
  if (/pizza/.test(value)) return 'pizza';
  if (/indian/.test(value)) return 'rice';
  return 'biryani';
}
function uniqueFoodPhoto(name, cuisine) {
  const preferred = preferredImageCategory(name, cuisine);
  for (const category of imageFallbacks[preferred] ?? [preferred]) {
    if (imageIndexes[category] < imageCounts[category]) {
      imageIndexes[category] += 1;
      return `https://raw.githubusercontent.com/surhud004/Foodish/main/public/assets/images/${category}/${category}${imageIndexes[category]}.jpg`;
    }
  }
  throw new Error('The unique food photo catalog is full.');
}
function uniqueRestaurantPhoto(name, cuisine, signatureDish) {
  const restaurantName = name.toLowerCase();
  const photoSubject = /burrito|wrap|biryani|dosa|idli|chaat|kulcha|naan|paratha|tikka|tandoor|thali|coffee|chai|curry|handi/.test(restaurantName)
    ? name
    : signatureDish;
  return uniqueFoodPhoto(photoSubject, cuisine);
}
const dishReviews = [
  ['Aarav S.', 5, 'Beautifully seasoned and cooked just right.'],
  ['Meera K.', 4, 'A generous portion with fresh, balanced flavours.'],
  ['Kabir M.', 5, 'Arrived warm and tasted freshly prepared.'],
];
const facilityNotes = {
  Cleanliness: ['Dining area looked tidy and well cared for.', 'Tables were clean throughout our visit.', 'The dining space felt fresh and orderly.'],
  Service: ['Staff were warm and checked in at the right time.', 'Quick, helpful service from start to finish.', 'Friendly team and a smooth visit.'],
  Ambience: ['Relaxed atmosphere that works well for a meal out.', 'Comfortable setting with a lively neighbourhood feel.', 'Pleasant lighting and an easygoing mood.'],
  Accessibility: ['Entry and seating were straightforward to reach.', 'Convenient access with helpful staff nearby.', 'Access was manageable; check ahead for specific needs.'],
  Parking: ['Street parking is available nearby, though it can fill up.', 'Some parking nearby; allow extra time at peak hours.', 'Nearby parking options make short visits convenient.'],
  Spaciousness: ['Seating feels comfortable for small groups.', 'A cosy layout with room to settle in.', 'Tables are spaced for a comfortable meal.'],
};
const originals = [
  [1, 'Indian'], [2, 'Punjabi'], [3, 'Street Food'], [4, 'North Indian'],
  [5, 'South Indian'], [6, 'Indian'], [7, 'Indian'],
];

for (const [id, cuisine] of originals) {
  const [originalRestaurant] = await sql`SELECT name, area FROM restaurants WHERE id = ${id}`;
  const restaurantPhoto = uniqueRestaurantPhoto(originalRestaurant?.name ?? cuisine, cuisine, dishes[cuisine][0][0]);
  await sql`UPDATE restaurants SET image_path = ${restaurantPhoto} WHERE id = ${id}`;
  for (const [itemName, category, subcategory, price, isVeg] of dishes[cuisine]) {
    const itemPhoto = uniqueFoodPhoto(itemName, cuisine);
    await sql`
      INSERT INTO menu_items (restaurant_id, name, category, subcategory, price, is_veg, image_path)
      VALUES (${id}, ${itemName}, ${category}, ${subcategory}, ${price + (id % 4) * 10}, ${isVeg}, ${itemPhoto})
      ON CONFLICT (restaurant_id, name) DO UPDATE SET category = EXCLUDED.category,
        subcategory = EXCLUDED.subcategory, price = EXCLUDED.price, is_veg = EXCLUDED.is_veg, image_path = EXCLUDED.image_path
    `;
  }
}

for (let i = 0; i < definitions.length; i += 1) {
  const [name, cuisine, area] = definitions[i];
  const id = i + 8;
  const imagePath = uniqueRestaurantPhoto(name, cuisine, dishes[cuisine][0][0]);
  await sql`
    INSERT INTO restaurants (id, name, cuisine, area, image_path)
    VALUES (${id}, ${name}, ${cuisine}, ${area}, ${imagePath})
    ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, cuisine = EXCLUDED.cuisine,
      area = EXCLUDED.area, image_path = EXCLUDED.image_path
  `;
  for (const [itemName, category, subcategory, price, isVeg] of dishes[cuisine]) {
    const itemPhoto = uniqueFoodPhoto(itemName, cuisine);
    await sql`
      INSERT INTO menu_items (restaurant_id, name, category, subcategory, price, is_veg, image_path)
      VALUES (${id}, ${itemName}, ${category}, ${subcategory}, ${price + (id % 4) * 10}, ${isVeg}, ${itemPhoto})
      ON CONFLICT (restaurant_id, name) DO UPDATE SET category = EXCLUDED.category,
        subcategory = EXCLUDED.subcategory, price = EXCLUDED.price, is_veg = EXCLUDED.is_veg, image_path = EXCLUDED.image_path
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

const allMenuItems = await sql`SELECT id, restaurant_id AS "restaurantId", name FROM menu_items ORDER BY restaurant_id, id`;
const menuReviewRows = [];
for (const item of allMenuItems) {
  const itemNotes = dishReviews.map(([reviewer, rating, comment], index) => ({
    reviewer,
    rating: index === 1 ? 4 : 5,
    comment: index === 0 ? `${comment} ${item.name} is a lovely pick.` : index === 1 ? `${comment} ${item.name} is worth trying.` : `${comment} ${item.name} made the meal.`,
  }));
  for (const note of itemNotes.slice(0, 2)) menuReviewRows.push({ menuItemId: item.id, reviewer: note.reviewer, rating: note.rating, comment: note.comment });
}
await sql`INSERT INTO menu_item_reviews (menu_item_id, reviewer_username, rating, comment)
  SELECT rows."menuItemId", rows.reviewer, rows.rating, rows.comment
  FROM json_to_recordset(${JSON.stringify(menuReviewRows)}::json) AS rows("menuItemId" integer, reviewer text, rating integer, comment text)
  ON CONFLICT (menu_item_id, reviewer_username, comment) DO NOTHING`;

const allRestaurants = await sql`SELECT id FROM restaurants ORDER BY id`;
const facilityRows = [];
for (const restaurant of allRestaurants) {
  for (const [index, category] of Object.keys(facilityNotes).entries()) {
    const variants = facilityNotes[category];
    const rating = category === 'Parking' || category === 'Accessibility' ? 3 + ((restaurant.id + index) % 3) : 4 + ((restaurant.id + index) % 2);
    facilityRows.push({ restaurantId: restaurant.id, category, rating, comment: variants[(restaurant.id + index) % variants.length] });
  }
}
await sql`INSERT INTO restaurant_facility_reviews (restaurant_id, category, rating, comment)
  SELECT rows."restaurantId", rows.category, rows.rating, rows.comment
  FROM json_to_recordset(${JSON.stringify(facilityRows)}::json) AS rows("restaurantId" integer, category text, rating integer, comment text)
  ON CONFLICT (restaurant_id, category) DO UPDATE SET rating = EXCLUDED.rating, comment = EXCLUDED.comment`;

await sql`UPDATE reviews SET reviewer_username = CASE MOD(id, 10)
  WHEN 0 THEN 'Aarav S.' WHEN 1 THEN 'Meera K.' WHEN 2 THEN 'Kabir M.' WHEN 3 THEN 'Riya P.'
  WHEN 4 THEN 'Dev A.' WHEN 5 THEN 'Ananya R.' WHEN 6 THEN 'Ishaan D.' WHEN 7 THEN 'Simran J.'
  WHEN 8 THEN 'Arjun B.' ELSE 'Tara N.' END
  WHERE reviewer_username IS NULL`;

await sql`SELECT setval(pg_get_serial_sequence('restaurants', 'id'), GREATEST((SELECT COALESCE(MAX(id), 1) FROM restaurants), 1), true)`;
await sql`SELECT setval(pg_get_serial_sequence('reviews', 'id'), GREATEST((SELECT COALESCE(MAX(id), 1) FROM reviews), 1), true)`;

