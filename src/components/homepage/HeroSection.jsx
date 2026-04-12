import { Link } from 'react-router-dom'
import { useAppContext } from '../../context/useAppContext'

export default function HeroSection() {
  const { isLoggedIn, login } = useAppContext()

  return (
    <section className="grid min-h-[75vh] w-full items-center gap-8 border-b border-emerald-200 py-10 md:grid-cols-[1.05fr_1fr]" id="home">
      <div className="pr-0 md:pr-8">
        <h1 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
          Eat healthy without stress.
        </h1>
        <p className="mt-4 max-w-xl text-base text-slate-700 md:text-lg">
          Build your weekly timetable, search available recipes, and get ingredient costs in seconds.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#recipes" className="rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800">
            Search Recipes
          </a>
          {isLoggedIn ? (
            <Link to="/weekly-timetable" className="rounded-full bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600">
              Create Timetable
            </Link>
          ) : (
            <button
              type="button"
              onClick={login}
              className="rounded-full bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Log in to Create Timetable
            </button>
          )}
        </div>
      </div>

      <div className="h-[58vh] min-h-85 overflow-hidden rounded-4xl">
        <img
          src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1400&q=80"
          alt="Healthy meal prep"
          className="h-full w-full object-cover"
        />
      </div>
    </section>
  )
}
