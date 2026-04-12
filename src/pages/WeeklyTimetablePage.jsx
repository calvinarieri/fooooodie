import { useAppContext } from '../context/useAppContext'
import { getRecipeById, recipeTotal, recipes } from '../data/recipes'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export default function WeeklyTimetablePage() {
  const { isLoggedIn, timetable, updateTimetable, pricing, login } = useAppContext()

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
      <section className="rounded-3xl border border-emerald-900/20 bg-white p-6 shadow-[0_16px_28px_rgba(0,0,0,0.08)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Weekly Timetable Planner</h1>
            <p className="mt-2 text-sm text-slate-700">This feature is for weekly planning. Your timetable organizes meals for the week, while deliveries are made daily based on each day in your plan.</p>
          </div>
          {!isLoggedIn ? (
            <button
              type="button"
              onClick={login}
              className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Log in to add timetable
            </button>
          ) : null}
        </div>

        <div className="mt-6 grid gap-3">
          {days.map((day) => {
            const recipe = getRecipeById(timetable[day])
            return (
              <div key={day} className="grid gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-3 md:grid-cols-[140px_1fr_180px] md:items-start">
                <p className="font-semibold text-emerald-800">{day}</p>
                <div>
                  <select
                    disabled={!isLoggedIn}
                    value={timetable[day] || ''}
                    onChange={(event) => updateTimetable(day, event.target.value)}
                    className="w-full rounded-xl border border-emerald-300 bg-white px-3 py-2 text-sm outline-none ring-emerald-500 focus:ring disabled:cursor-not-allowed disabled:bg-slate-100"
                  >
                    <option value="">Choose a recipe</option>
                    {recipes.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.name}
                      </option>
                    ))}
                  </select>

                  {recipe ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {recipe.ingredients.map((ingredient) => (
                        <span
                          key={ingredient.name}
                          className="inline-flex items-center rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-emerald-800"
                        >
                          {ingredient.name}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
                <p className="text-sm font-semibold text-orange-700">
                  {recipe ? `KES ${recipeTotal(recipe).toLocaleString()}` : 'No meal selected'}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Daily average</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">KES {pricing.dailyAverage.toLocaleString()}</p>
          </article>
          <article className="rounded-2xl border border-orange-200 bg-orange-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-orange-700">Weekly total</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">KES {pricing.weeklyTotal.toLocaleString()}</p>
          </article>
          <article className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Monthly estimate</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">KES {pricing.monthlyEstimate.toLocaleString()}</p>
          </article>
        </div>
      </section>
    </main>
  )
}
