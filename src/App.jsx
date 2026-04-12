import { Navigate, Route, Routes } from 'react-router-dom'
import NavigationBar from './components/homepage/NavigationBar'
import Footer from './components/homepage/Footer'
import Homepage from './pages/Homepage'
import RecipeDetailPage from './pages/RecipeDetailPage'
import HowItWorksPage from './pages/HowItWorksPage'
import WeeklyTimetablePage from './pages/WeeklyTimetablePage'
import ShoppingSupportPage from './pages/ShoppingSupportPage'
import ContactPage from './pages/ContactPage'
import ProfilePage from './pages/ProfilePage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import { useAppContext } from './context/useAppContext'

function App() { 
  const { isLoggedIn } = useAppContext()

  return (
    <div className="flex min-h-screen flex-col">
      <NavigationBar />

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/recipe/:recipeId" element={<RecipeDetailPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route
          path="/weekly-timetable"
          element={isLoggedIn ? <WeeklyTimetablePage /> : <Navigate to="/contact" replace />}
        />
        <Route path="/shopping-support" element={<ShoppingSupportPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
