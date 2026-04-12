import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import { getCookableRecipesByLocation, kenyaLocations, recipeTotal, recipes } from '../../data/recipes'

export default function RecipeSearchSection() {
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')

  const list = useMemo(() => {
    const available = getCookableRecipesByLocation(location)
    const q = query.trim().toLowerCase()
    if (!q) {
      return available
    }
    return available.filter((recipe) => {
      return (
        recipe.name.toLowerCase().includes(q) ||
        recipe.ingredients.some((item) => item.name.toLowerCase().includes(q))
      )
    })
  }, [location, query])

  return (
    <section className="w-full py-10" id="recipes">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">Instant Recipe Search (Today)</h2>
          <p className="mt-1 text-sm text-slate-700">When deciding what to take now, pin your location and instantly get recipes where ingredients are available nearby.</p>
        </div>
        <p className="text-sm font-semibold text-emerald-800">{list.length} foods available</p>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="grid gap-3 sm:grid-cols-[1fr_220px]">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search recipe or ingredient"
              className="w-full rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-sm outline-none ring-emerald-500 focus:ring"
            />
            <select
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="w-full rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-sm outline-none ring-emerald-500 focus:ring"
            >
              <option value="">All Kenya locations</option>
              {kenyaLocations.map((locationOption) => (
                <option key={locationOption.id} value={locationOption.id}>
                  {locationOption.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4 divide-y divide-emerald-100 rounded-2xl border border-emerald-200 bg-white">
            {list.map((recipe) => (
              <article key={recipe.id} className="grid gap-3 p-3 md:grid-cols-[120px_1fr_170px] md:items-center">
                <img src={recipe.image} alt={recipe.name} className="h-24 w-full rounded-xl object-cover" />
                <div>
                  <h3 className="font-bold text-slate-900">{recipe.name}</h3>
                  <p className="mt-1 text-xs text-slate-600">{recipe.prepTime} • {recipe.tags.join(' • ')}</p>
                  <p className="mt-1 text-xs text-slate-600">Ingredients: {recipe.ingredients.map((item) => item.name).join(', ')}</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-orange-700">KES {recipeTotal(recipe).toLocaleString()}</p>
                  <Link
                    to={`/recipe/${recipe.id}`}
                    className="mt-2 inline-flex rounded-full bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
                  >
                    View food page
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-sm font-semibold text-emerald-800">Live Kenya map</p>
          <div className="mt-3 h-72 overflow-hidden rounded-2xl border border-emerald-100">
            <MapContainer center={[-0.5, 37.5]} zoom={6} className="h-full w-full" scrollWheelZoom>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {kenyaLocations.map((city) => {
                const selected = city.id === location
                return (
                  <CircleMarker
                    key={city.id}
                    center={city.coords}
                    radius={selected ? 11 : 8}
                    pathOptions={{
                      color: selected ? '#c2410c' : '#047857',
                      fillColor: selected ? '#f97316' : '#10b981',
                      fillOpacity: 0.92,
                    }}
                    eventHandlers={{ click: () => setLocation(city.id) }}
                  >
                    <Popup>
                      <div className="text-sm">
                        <p className="font-semibold text-slate-900">{city.label}</p>
                        <button
                          type="button"
                          onClick={() => setLocation(city.id)}
                          className="mt-2 rounded-full bg-emerald-700 px-3 py-1 text-xs font-semibold text-white"
                        >
                          Filter foods
                        </button>
                      </div>
                    </Popup>
                  </CircleMarker>
                )
              })}
            </MapContainer>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <p className="text-xs text-slate-600">Tap any pin to filter, then clear if needed.</p>
            <button
              type="button"
              onClick={() => setLocation('')}
              disabled={!location}
              className="rounded-full border border-orange-500 px-3 py-1 text-xs font-semibold text-orange-700 transition hover:bg-orange-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Clear filter
            </button>
          </div>
        </div>
      </div>

      <p className="mt-2 text-xs text-slate-500">Database recipes: {recipes.length} • Currency: KES</p>
    </section>
  )
}
