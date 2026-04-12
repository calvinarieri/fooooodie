import { Link, useNavigate, useParams } from 'react-router-dom'
import { getRecipeById, recipeTotal } from '../data/recipes'
import { useAppContext } from '../context/useAppContext'

const cookGuide = {
  r1: [
    'Boil or reheat rice until fluffy and set aside.',
    'Saute onion, tomato, and pepper in a little oil.',
    'Scramble eggs, then mix in sukuma wiki until tender.',
    'Combine with rice, season, and stir-fry for 2-3 minutes.'
  ],
  r2: [
    'Boil beans until soft and well cooked.',
    'Peel and pan-fry plantain until golden.',
    'Cook tomato and onion into a quick sauce.',
    'Serve beans and plantain together, topped with sauce.'
  ],
  r3: [
    'Warm oats with milk on low heat for 4-5 minutes.',
    'Slice banana and apple while oats cook.',
    'Pour oats into a bowl and top with fruits.',
    'Serve immediately as a quick breakfast bowl.'
  ],
  r4: [
    'Prepare ugali with water and ugali flour until firm.',
    'Saute onion, tomato, and pepper to make sauce.',
    'Add eggs to sauce and cook gently until set.',
    'Serve ugali hot with the egg tomato sauce.'
  ],
  r5: [
    'Season tilapia and pan-sear or grill until cooked through.',
    'Saute onion and tomato into a light sauce.',
    'Add sukuma wiki and cook briefly until tender.',
    'Plate fish with greens and serve warm.'
  ]
}

export default function RecipeDetailPage() {
  const { recipeId } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useAppContext()

  const recipe = getRecipeById(recipeId)

  if (!recipe) {
    return (
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
        <section className="rounded-3xl border border-orange-200 bg-orange-50 p-6">
          <h1 className="text-2xl font-bold text-orange-700">Recipe not found</h1>
          <Link to="/" className="mt-4 inline-flex rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white">
            Back to home
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
      <section className="overflow-hidden rounded-3xl border border-emerald-900/20 bg-white shadow-[0_16px_28px_rgba(0,0,0,0.08)]">
        <div className="grid gap-6 p-6 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <img src={recipe.image} alt={recipe.name} className="h-85 w-full rounded-3xl object-cover" />

          <div>
            <p className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
              🍽️ Food details page
            </p>
            <h1 className="mt-3 text-3xl font-bold text-slate-900">{recipe.name}</h1>
            <p className="mt-2 text-sm text-slate-700">Prep time: {recipe.prepTime}</p>
            <p className="mt-1 text-sm text-slate-700">Best for: {recipe.tags.join(', ')}</p>
            <p className="mt-4 text-2xl font-extrabold text-orange-700">KES {recipeTotal(recipe).toLocaleString()}</p>

            <div className="mt-5 grid gap-2">
              <h2 className="text-base font-bold text-slate-900">Ingredients included</h2>
              <div className="flex flex-wrap gap-2">
                {recipe.ingredients.map((ingredient) => (
                  <span
                    key={ingredient.name}
                    className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-800"
                  >
                    {ingredient.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <h2 className="text-base font-bold text-emerald-800">How to cook it</h2>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-700">
                {(cookGuide[recipe.id] || ['Prepare ingredients, cook to preference, and serve warm.']).map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => addToCart(recipe.id)}
                className="inline-flex items-center rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                🛒 Add to cart
              </button>
              <button
                type="button"
                onClick={() => navigate('/cart')}
                className="inline-flex items-center rounded-full bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Go to checkout
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
