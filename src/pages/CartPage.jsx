import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getRecipeById, recipeTotal } from '../data/recipes'
import { useAppContext } from '../context/useAppContext'

export default function CartPage() {
  const { isLoggedIn, cart, updateCartQty, login } = useAppContext()
  const [plan, setPlan] = useState('weekly')

  const cartRows = useMemo(() => {
    return Object.entries(cart)
      .map(([recipeId, qty]) => ({ recipeId, qty, recipe: getRecipeById(recipeId) }))
      .filter((row) => row.recipe)
  }, [cart])

  const ingredientSummary = useMemo(() => {
    const map = new Map()
    for (const row of cartRows) {
      for (const ingredient of row.recipe.ingredients) {
        const previous = map.get(ingredient.name) || { qty: 0, total: 0 }
        map.set(ingredient.name, {
          qty: previous.qty + row.qty,
          total: previous.total + ingredient.price * row.qty,
        })
      }
    }
    return Array.from(map.entries()).map(([name, value]) => ({ name, ...value }))
  }, [cartRows])

  const weeklyTotal = cartRows.reduce((sum, row) => sum + recipeTotal(row.recipe) * row.qty, 0)
  const dailyAverage = Math.round(weeklyTotal / 7)
  const monthlyEstimate = weeklyTotal * 4

  const paymentAmount =
    plan === 'daily' ? dailyAverage : plan === 'monthly' ? monthlyEstimate : weeklyTotal

  function getCheckoutLink() {
    if (!isLoggedIn) {
      login()
    }
    return `/checkout?plan=${plan}`
  }

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
      <section className="rounded-3xl border border-emerald-900/20 bg-white p-6 shadow-[0_16px_28px_rgba(0,0,0,0.08)]">
        <h1 className="text-3xl font-bold text-slate-900">Cart Review</h1>
        <p className="mt-2 text-sm text-slate-700">Review selected foods and choose a delivery payment cadence. Payment details happen in the Checkout page.</p>

        {ingredientSummary.length === 0 ? (
          <p className="mt-6 rounded-xl bg-orange-50 p-4 text-sm font-medium text-orange-700">
            Your cart is empty. Open a food page from Home and tap Add to cart.
          </p>
        ) : (
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <article className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <h2 className="text-lg font-bold text-emerald-800">Selected foods</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {cartRows.map((row) => (
                  <li key={row.recipe.id} className="rounded-lg bg-white px-3 py-2">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-semibold text-slate-800">{row.recipe.name}</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateCartQty(row.recipe.id, row.qty - 1)}
                          className="grid h-7 w-7 place-items-center rounded-full border border-emerald-300 text-emerald-800"
                        >
                          -
                        </button>
                        <span className="w-5 text-center font-semibold text-slate-800">{row.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(row.recipe.id, row.qty + 1)}
                          className="grid h-7 w-7 place-items-center rounded-full border border-emerald-300 text-emerald-800"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">KES {(recipeTotal(row.recipe) * row.qty).toLocaleString()}</p>
                  </li>
                ))}
              </ul>

              <h2 className="mt-5 text-lg font-bold text-emerald-800">Ingredients summary</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {ingredientSummary.map((item) => (
                  <li key={item.name} className="flex items-center justify-between rounded-lg bg-white px-3 py-2">
                    <span className="font-medium capitalize text-slate-800">{item.name}</span>
                    <span className="text-slate-700">{item.qty}x • KES {item.total.toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-orange-200 bg-orange-50 p-4">
              <h2 className="text-lg font-bold text-orange-700">Delivery cadence</h2>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => setPlan('daily')} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${plan === 'daily' ? 'bg-emerald-700 text-white' : 'bg-white text-emerald-800'}`}>
                  Daily
                </button>
                <button type="button" onClick={() => setPlan('weekly')} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${plan === 'weekly' ? 'bg-emerald-700 text-white' : 'bg-white text-emerald-800'}`}>
                  Weekly
                </button>
                <button type="button" onClick={() => setPlan('monthly')} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${plan === 'monthly' ? 'bg-emerald-700 text-white' : 'bg-white text-emerald-800'}`}>
                  Monthly
                </button>
              </div>

              <p className="mt-4 text-sm text-slate-700">Total to pay</p>
              <p className="mt-1 text-3xl font-bold text-slate-900">KES {paymentAmount.toLocaleString()}</p>

              {!isLoggedIn ? (
                <button
                  type="button"
                  onClick={login}
                  className="mt-4 w-full rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  Log in to proceed to payment
                </button>
              ) : (
                <Link
                  to={getCheckoutLink()}
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800"
                >
                  Continue to checkout ({plan})
                </Link>
              )}
            </article>
          </div>
        )}
      </section>
    </main>
  )
}
