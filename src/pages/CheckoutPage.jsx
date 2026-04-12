import { useMemo, useState } from 'react'
import { CircleMarker, MapContainer, TileLayer, useMapEvents } from 'react-leaflet'
import { useSearchParams } from 'react-router-dom'
import { getRecipeById, recipeTotal } from '../data/recipes'
import { useAppContext } from '../context/useAppContext'

function CheckoutPin({ position, onSelect }) {
  useMapEvents({
    click(event) {
      onSelect([event.latlng.lat, event.latlng.lng])
    },
  })

  return (
    <CircleMarker
      center={position}
      radius={10}
      pathOptions={{ color: '#c2410c', fillColor: '#f97316', fillOpacity: 0.9 }}
    />
  )
}

const methods = [
  { id: 'mpesa', label: 'M-Pesa' },
  { id: 'airtel', label: 'Airtel Money' },
  { id: 'paypal', label: 'PayPal' },
  { id: 'visa', label: 'Visa / Card' },
]

export default function CheckoutPage() {
  const { isLoggedIn, cart, clearCart, login } = useAppContext()
  const [searchParams] = useSearchParams()
  const plan = searchParams.get('plan') || 'weekly'

  const [method, setMethod] = useState('mpesa')
  const [address, setAddress] = useState('')
  const [walletRef, setWalletRef] = useState('')
  const [pinPosition, setPinPosition] = useState([-1.286389, 36.817223])
  const [paymentStatus, setPaymentStatus] = useState('idle')
  const [paymentMessage, setPaymentMessage] = useState('')

  const cartRows = useMemo(() => {
    return Object.entries(cart)
      .map(([recipeId, qty]) => ({ recipeId, qty, recipe: getRecipeById(recipeId) }))
      .filter((row) => row.recipe)
  }, [cart])

  const weeklyTotal = cartRows.reduce((sum, row) => sum + recipeTotal(row.recipe) * row.qty, 0)
  const dailyAverage = Math.round(weeklyTotal / 7)
  const monthlyEstimate = weeklyTotal * 4

  const payable =
    plan === 'daily' ? dailyAverage : plan === 'monthly' ? monthlyEstimate : weeklyTotal

  function processPayment() {
    if (!isLoggedIn) {
      login()
      return
    }

    if (!address.trim() || !walletRef.trim()) {
      setPaymentStatus('failed')
      setPaymentMessage('Please complete payment contact and delivery address details.')
      return
    }

    const success = Math.random() > 0.3
    if (success) {
      setPaymentStatus('success')
      setPaymentMessage(`Payment confirmed via ${methods.find((item) => item.id === method)?.label}. Delivery has been scheduled.`)
      clearCart()
      setWalletRef('')
      setAddress('')
    } else {
      setPaymentStatus('failed')
      setPaymentMessage('Payment failed. Please retry or choose another payment method.')
    }
  }

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
      <section className="rounded-3xl border border-emerald-900/20 bg-white p-6 shadow-[0_16px_28px_rgba(0,0,0,0.08)]">
        <h1 className="text-3xl font-bold text-slate-900">Payment Checkout</h1>
        <p className="mt-2 inline-flex items-center gap-2 text-sm text-slate-700">
          Powered by <span className="font-semibold text-emerald-800">Arieri&apos;s World Wallet</span>
          <span aria-hidden="true"><img className='h-6' src='image.png' /></span>
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <article className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <h2 className="text-lg font-bold text-emerald-800">Order summary</h2>
            <p className="mt-2 text-sm text-slate-700">Cadence: <span className="font-semibold capitalize">{plan}</span></p>
            <p className="mt-1 text-3xl font-extrabold text-slate-900">KES {payable.toLocaleString()}</p>

            <ul className="mt-4 space-y-2 text-sm">
              {cartRows.map((row) => (
                <li key={row.recipe.id} className="flex items-center justify-between rounded-lg bg-white px-3 py-2">
                  <span className="font-medium text-slate-800">{row.recipe.name}</span>
                  <span className="text-slate-700">{row.qty}x</span>
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Payment method</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {methods.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMethod(item.id)}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                      method === item.id
                        ? 'border-emerald-700 bg-emerald-700 text-white'
                        : 'border-emerald-200 bg-white text-emerald-800 hover:bg-emerald-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <label htmlFor="wallet-ref" className="mt-4 block text-xs font-semibold uppercase tracking-wide text-slate-700">
              {method === 'visa' ? 'Card number or account' : 'Phone / account reference'}
            </label>
            <input
              id="wallet-ref"
              value={walletRef}
              onChange={(event) => setWalletRef(event.target.value)}
              placeholder={method === 'visa' ? '4111 1111 1111 1111' : 'e.g. +2547...'}
              className="mt-1 w-full rounded-xl border border-emerald-300 bg-white px-3 py-2 text-sm outline-none ring-emerald-500 focus:ring"
            />
          </article>

          <article className="rounded-2xl border border-orange-200 bg-orange-50 p-4">
            <h2 className="text-lg font-bold text-orange-700">Delivery confirmation</h2>
            <p className="mt-2 text-sm text-slate-700">Pin exact location and enter your full address for dispatch.</p>

            <div className="mt-3 h-56 overflow-hidden rounded-2xl border border-orange-200 bg-white">
              <MapContainer center={pinPosition} zoom={11} className="h-full w-full">
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <CheckoutPin position={pinPosition} onSelect={setPinPosition} />
              </MapContainer>
            </div>
            <p className="mt-2 text-xs text-slate-700">📍 Pinned point: {pinPosition[0].toFixed(5)}, {pinPosition[1].toFixed(5)}</p>

            <label htmlFor="delivery-address" className="mt-3 block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Full address
            </label>
            <textarea
              id="delivery-address"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              placeholder="House number, street, landmark, area"
              className="mt-1 h-24 w-full rounded-xl border border-orange-200 bg-white px-3 py-2 text-sm outline-none ring-orange-500 focus:ring"
            />

            {!isLoggedIn ? (
              <button
                type="button"
                onClick={login}
                className="mt-4 w-full rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Log in to complete checkout
              </button>
            ) : (
              <button
                type="button"
                onClick={processPayment}
                className="mt-4 w-full rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                Confirm payment
              </button>
            )}

            {paymentStatus !== 'idle' ? (
              <p
                className={`mt-3 rounded-xl px-3 py-2 text-sm font-semibold ${
                  paymentStatus === 'success'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {paymentStatus === 'success' ? 'Payment confirmation: ' : 'Payment status: '}
                {paymentMessage}
              </p>
            ) : null}
          </article>
        </div>
      </section>
    </main>
  )
}
