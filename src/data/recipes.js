export const kenyaLocations = [
  { id: 'nairobi', label: 'Nairobi', coords: [-1.286389, 36.817223] },
  { id: 'mombasa', label: 'Mombasa', coords: [-4.043477, 39.668206] },
  { id: 'kisumu', label: 'Kisumu', coords: [-0.091702, 34.767956] },
  { id: 'nakuru', label: 'Nakuru', coords: [-0.303099, 36.080025] },
  { id: 'eldoret', label: 'Eldoret', coords: [0.514277, 35.26978] },
  { id: 'nyeri', label: 'Nyeri', coords: [-0.42013, 36.94759] },
  { id: 'thika', label: 'Thika', coords: [-1.039596, 37.083375] },
  { id: 'malindi', label: 'Malindi', coords: [-3.21799, 40.11689] },
]

export const locationInventory = {
  nairobi: [
    'rice', 'beans', 'tomato', 'onion', 'pepper', 'egg', 'sukuma wiki', 'chicken', 'plantain', 'fish', 'oats', 'ugali flour', 'banana', 'apple', 'milk', 'tilapia'
  ],
  mombasa: [
    'rice', 'beans', 'tomato', 'onion', 'pepper', 'egg', 'chicken', 'fish', 'oats', 'cassava', 'lettuce', 'coconut milk', 'banana', 'apple', 'milk', 'tilapia'
  ],
  kisumu: [
    'rice', 'beans', 'tomato', 'onion', 'pepper', 'egg', 'plantain', 'sukuma wiki', 'oats', 'tilapia', 'ugali flour', 'banana', 'apple', 'milk'
  ],
  nakuru: [
    'rice', 'beans', 'tomato', 'onion', 'pepper', 'egg', 'sukuma wiki', 'chicken', 'oats', 'ugali flour', 'banana', 'apple', 'milk'
  ],
  eldoret: [
    'rice', 'beans', 'tomato', 'onion', 'pepper', 'egg', 'sukuma wiki', 'chicken', 'oats', 'ugali flour', 'banana', 'apple', 'milk'
  ],
  nyeri: [
    'rice', 'beans', 'tomato', 'onion', 'pepper', 'egg', 'sukuma wiki', 'plantain', 'oats', 'ugali flour', 'banana', 'apple', 'milk'
  ],
  thika: [
    'rice', 'beans', 'tomato', 'onion', 'pepper', 'egg', 'sukuma wiki', 'chicken', 'oats', 'ugali flour', 'banana', 'apple', 'milk'
  ],
  malindi: [
    'rice', 'beans', 'tomato', 'onion', 'pepper', 'egg', 'fish', 'tilapia', 'oats', 'coconut milk', 'banana', 'apple', 'milk'
  ],
}

export const recipes = [
  {
    id: 'r1',
    name: 'Veggie Egg Fried Rice',
    image:
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80',
    prepTime: '25 mins',
    tags: ['balanced', 'quick'],
    availableIn: kenyaLocations.map((location) => location.id),
    ingredients: [
      { name: 'rice', price: 260 },
      { name: 'egg', price: 180 },
      { name: 'tomato', price: 90 },
      { name: 'onion', price: 70 },
      { name: 'pepper', price: 60 },
      { name: 'sukuma wiki', price: 80 },
    ],
  },
  {
    id: 'r2',
    name: 'Beans and Plantain Bowl',
    image:
      'https://images.unsplash.com/photo-1515543904379-3d757afe72e2?auto=format&fit=crop&w=900&q=80',
    prepTime: '35 mins',
    tags: ['high-fiber', 'affordable'],
    availableIn: ['nairobi', 'kisumu', 'nakuru', 'eldoret', 'nyeri', 'thika'],
    ingredients: [
      { name: 'beans', price: 240 },
      { name: 'plantain', price: 160 },
      { name: 'tomato', price: 90 },
      { name: 'onion', price: 70 },
    ],
  },
  {
    id: 'r3',
    name: 'Oats Fruit Power Bowl',
    image:
      'https://images.unsplash.com/photo-1517673400267-0251440c45dc?auto=format&fit=crop&w=900&q=80',
    prepTime: '10 mins',
    tags: ['breakfast', 'quick'],
    availableIn: kenyaLocations.map((location) => location.id),
    ingredients: [
      { name: 'oats', price: 180 },
      { name: 'banana', price: 80 },
      { name: 'apple', price: 120 },
      { name: 'milk', price: 140 },
    ],
  },
  {
    id: 'r4',
    name: 'Ugali and Egg Tomato Sauce',
    image:
      'https://images.unsplash.com/photo-1485963631004-f2f00b1d6606?auto=format&fit=crop&w=900&q=80',
    prepTime: '30 mins',
    tags: ['classic', 'filling'],
    availableIn: ['nairobi', 'kisumu', 'nakuru', 'eldoret', 'nyeri', 'thika'],
    ingredients: [
      { name: 'ugali flour', price: 170 },
      { name: 'egg', price: 180 },
      { name: 'tomato', price: 90 },
      { name: 'onion', price: 70 },
      { name: 'pepper', price: 60 },
    ],
  },
  {
    id: 'r5',
    name: 'Simple Tilapia and Greens Plate',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
    prepTime: '28 mins',
    tags: ['protein', 'low-carb'],
    availableIn: ['mombasa', 'kisumu', 'malindi', 'nairobi'],
    ingredients: [
      { name: 'tilapia', price: 300 },
      { name: 'sukuma wiki', price: 80 },
      { name: 'tomato', price: 90 },
      { name: 'onion', price: 70 },
    ],
  },
]

export function getRecipeById(id) {
  return recipes.find((recipe) => recipe.id === id)
}

export function recipeTotal(recipe) {
  return recipe.ingredients.reduce((sum, ingredient) => sum + ingredient.price, 0)
}

export function getCookableRecipesByLocation(location) {
  const key = (location || '').trim().toLowerCase()
  if (!key || !locationInventory[key]) {
    return recipes
  }

  const stock = new Set(locationInventory[key])
  return recipes.filter((recipe) => {
    const soldInLocation = recipe.availableIn.includes(key)
    const ingredientsAvailable = recipe.ingredients.every((ingredient) => stock.has(ingredient.name))
    return soldInLocation && ingredientsAvailable
  })
}
