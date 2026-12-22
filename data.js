export const categories = ['Chicken', 'Beef', 'Seafood', 'Pasta', 'Dessert', 'Breakfast', 'Vegetarian', 'Lamb', 'Side', 'Starter'];

export const icon = c => `https://www.themealdb.com/images/category/${c.toLowerCase()}.png`;

const make = (category, name, time, servings, calories, difficulty, ingredients, instructions) => ({
  id: name, category, name, time, servings, calories, difficulty, ingredients, instructions, image: icon(category),
});

export const recipes = [
  make('Chicken', 'Chicken Kicap', '40 min', 4, '380 kcal', 'Easy', '500g chicken\n4 tbsp sweet soy sauce\n1 onion\n3 cloves garlic', '1. Fry the chicken.\n2. Saute onion and garlic.\n3. Add soy sauce and chicken, simmer 10 minutes.'),
  make('Beef', 'Black Pepper Beef', '30 min', 3, '420 kcal', 'Medium', '300g beef\n1 tbsp black pepper\n1 capsicum\n2 tbsp oyster sauce', '1. Slice the beef.\n2. Stir-fry on high heat.\n3. Add capsicum, pepper and sauce.'),
  make('Seafood', 'Butter Prawns', '25 min', 3, '350 kcal', 'Medium', '400g prawns\n2 tbsp butter\nCurry leaves\n3 tbsp evaporated milk', '1. Fry the prawns.\n2. Melt butter with curry leaves.\n3. Add milk and prawns, toss.'),
  make('Pasta', 'Aglio Olio', '20 min', 2, '450 kcal', 'Easy', '200g spaghetti\n5 cloves garlic\n3 tbsp olive oil\nChili flakes', '1. Boil spaghetti.\n2. Fry garlic in oil.\n3. Toss with pasta and chili.'),
  make('Dessert', 'Mango Pudding', '2 hr', 4, '220 kcal', 'Easy', '2 mangoes\n10g gelatin\n200ml milk\n50g sugar', '1. Blend mango and milk.\n2. Add dissolved gelatin and sugar.\n3. Chill until set.'),
  make('Breakfast', 'Cheese Omelette', '10 min', 1, '300 kcal', 'Easy', '2 eggs\n30g cheese\nSalt\n1 tsp butter', '1. Beat eggs with salt.\n2. Cook in butter.\n3. Add cheese and fold.'),
  make('Vegetarian', 'Vegetable Fried Rice', '20 min', 2, '390 kcal', 'Easy', '2 cups cooked rice\n1 carrot\nPeas\n2 tbsp soy sauce', '1. Fry the vegetables.\n2. Add rice.\n3. Season with soy sauce.'),
  make('Lamb', 'Grilled Lamb Chops', '35 min', 2, '520 kcal', 'Medium', '4 lamb chops\nRosemary\n2 cloves garlic\nOlive oil', '1. Marinate the lamb 15 minutes.\n2. Grill 4 minutes per side.\n3. Rest before serving.'),
  make('Side', 'Mashed Potato', '30 min', 4, '210 kcal', 'Easy', '4 potatoes\n50g butter\n100ml milk\nSalt', '1. Boil potatoes.\n2. Mash.\n3. Mix in butter, milk and salt.'),
  make('Starter', 'Mushroom Soup', '35 min', 4, '180 kcal', 'Medium', '300g mushrooms\n1 onion\n500ml stock\n100ml cream', '1. Saute onion and mushrooms.\n2. Add stock and simmer.\n3. Blend and add cream.'),
];
