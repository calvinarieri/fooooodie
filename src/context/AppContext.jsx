import { useMemo, useState } from 'react'
import { getRecipeById, recipeTotal } from '../data/recipes'
import AppContext from './app-context'

const TIMETABLE_KEY = 'biteflux_timetable_v1'
const AUTH_KEY = 'biteflux_auth_v1'
const CART_KEY = 'biteflux_cart_v1'

function readLocal(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

const defaultTimetable = {
  Monday: '',
  Tuesday: '',
  Wednesday: '',
  Thursday: '',
  Friday: '',
  Saturday: '',
  Sunday: '',
}

export function AppProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(() => readLocal(AUTH_KEY, false))
  const [timetable, setTimetable] = useState(() => readLocal(TIMETABLE_KEY, defaultTimetable))
  const [cart, setCart] = useState(() => readLocal(CART_KEY, {}))

  function login() {
    setIsLoggedIn(true)
    localStorage.setItem(AUTH_KEY, JSON.stringify(true))
  }

  function logout() {
    setIsLoggedIn(false)
    localStorage.setItem(AUTH_KEY, JSON.stringify(false))
  }

  function updateTimetable(day, recipeId) {
    const updated = { ...timetable, [day]: recipeId }
    setTimetable(updated)
    localStorage.setItem(TIMETABLE_KEY, JSON.stringify(updated))
  }

  function addToCart(recipeId) {
    setCart((prev) => {
      const updated = {
        ...prev,
        [recipeId]: (prev[recipeId] || 0) + 1,
      }
      localStorage.setItem(CART_KEY, JSON.stringify(updated))
      return updated
    })
  }

  function updateCartQty(recipeId, qty) {
    setCart((prev) => {
      const safeQty = Math.max(0, qty)
      const updated = { ...prev }
      if (safeQty === 0) {
        delete updated[recipeId]
      } else {
        updated[recipeId] = safeQty
      }
      localStorage.setItem(CART_KEY, JSON.stringify(updated))
      return updated
    })
  }

  function clearCart() {
    setCart({})
    localStorage.setItem(CART_KEY, JSON.stringify({}))
  }

  const pricing = useMemo(() => {
    const perDay = Object.entries(timetable).map(([day, recipeId]) => {
      const recipe = getRecipeById(recipeId)
      return {
        day,
        recipe,
        total: recipe ? recipeTotal(recipe) : 0,
      }
    })

    const weeklyTotal = perDay.reduce((sum, row) => sum + row.total, 0)
    const dailyAverage = Math.round(weeklyTotal / 7)

    return {
      perDay,
      weeklyTotal,
      dailyAverage,
      monthlyEstimate: weeklyTotal * 4,
    }
  }, [timetable])

  const value = {
    isLoggedIn,
    login,
    logout,
    timetable,
    updateTimetable,
    pricing,
    cart,
    addToCart,
    updateCartQty,
    clearCart,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
