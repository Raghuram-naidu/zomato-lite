INSERT INTO restaurants (id, name, cuisine, area, image_path)
VALUES
  (1, 'Ludhiana Burrito', 'Indian', 'Sector 32', '/paneer-burrito.png'),
  (2, 'Kulcha Corner', 'Punjabi', 'Model Town', '/kulcha.png'),
  (3, 'Chaat & Chai', 'Street Food', 'Sarabha Nagar', '/chaat.png'),
  (4, 'Tandoor Lane', 'North Indian', 'Ferozepur Road', '/tandoori-paneer.png'),
  (5, 'Dosa District', 'South Indian', 'Civil Lines', '/dosa.png'),
  (6, 'Thali House', 'Indian', 'BRS Nagar', '/thali.png'),
  (7, 'Saffron Spoon', 'Indian', 'Ghumar Mandi', '/biryani.png')
ON CONFLICT (id) DO UPDATE
SET name = EXCLUDED.name,
    cuisine = EXCLUDED.cuisine,
    area = EXCLUDED.area,
    image_path = EXCLUDED.image_path;

INSERT INTO reviews (id, restaurant_id, rating, comment, created_at)
VALUES
  (101, 1, 5, 'Paneer burrito is unreal', NOW() - INTERVAL '8 days'),
  (102, 1, 4, 'Good, but slow service', NOW() - INTERVAL '6 days'),
  (103, 1, 4, 'Solid. Would repeat.', NOW() - INTERVAL '2 days'),
  (201, 2, 5, 'Flaky kulcha, rich chole, excellent chutney.', NOW() - INTERVAL '8 days'),
  (202, 2, 4, 'Great brunch and the onions were especially fresh.', NOW() - INTERVAL '5 days'),
  (203, 2, 5, 'Crisp outside and soft inside.', NOW() - INTERVAL '2 days'),
  (204, 3, 5, 'The tamarind and mint hit the perfect balance.', NOW() - INTERVAL '8 days'),
  (205, 3, 4, 'Fresh, crunchy, and generous with the toppings.', NOW() - INTERVAL '5 days'),
  (206, 3, 4, 'A bright little stop for chaat.', NOW() - INTERVAL '2 days'),
  (207, 4, 5, 'Smoky paneer with a lovely char.', NOW() - INTERVAL '8 days'),
  (208, 4, 4, 'Tender, well-spiced, and plenty of chutney.', NOW() - INTERVAL '5 days'),
  (209, 4, 5, 'Really good tandoori flavours.', NOW() - INTERVAL '2 days'),
  (210, 5, 5, 'Dosa was crisp, and the sambar was full of flavour.', NOW() - INTERVAL '8 days'),
  (211, 5, 4, 'Lovely chutneys and a generous filling.', NOW() - INTERVAL '5 days'),
  (212, 5, 5, 'A great, light meal.', NOW() - INTERVAL '2 days'),
  (213, 6, 5, 'Comforting dal and a nicely balanced thali.', NOW() - INTERVAL '8 days'),
  (214, 6, 4, 'A generous plate with fresh sides.', NOW() - INTERVAL '5 days'),
  (215, 6, 5, 'The paneer and naan were standouts.', NOW() - INTERVAL '2 days'),
  (216, 7, 5, 'Fragrant biryani with just the right heat.', NOW() - INTERVAL '8 days'),
  (217, 7, 4, 'Generous portion and cooling raita.', NOW() - INTERVAL '5 days'),
  (218, 7, 5, 'Fresh, aromatic, and well seasoned.', NOW() - INTERVAL '2 days')
ON CONFLICT (id) DO NOTHING;

SELECT setval(pg_get_serial_sequence('restaurants', 'id'), GREATEST((SELECT COALESCE(MAX(id), 1) FROM restaurants), 1), true);
SELECT setval(pg_get_serial_sequence('reviews', 'id'), GREATEST((SELECT COALESCE(MAX(id), 1) FROM reviews), 1), true);

