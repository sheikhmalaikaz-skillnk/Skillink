import { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { toast } from 'react-toastify'

const Pricing = () => {
  const { user, loginUser } = useApp()
  const [showPayment, setShowPayment] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [paymentDone, setPaymentDone] = useState(false)

  const plans = [
    {
      name: 'Free',
      price: '0',
      features: ['Browse all jobs', 'Apply to 5 jobs/month', 'Basic profile'],
      notIncluded: ['Post jobs', 'Featured listings', 'Priority support'],
      cta: 'Current Plan',
      popular: false,
      disabled: true,
    },
    {
      name: 'Pro',
      price: '999',
      features: ['Unlimited job applications', 'Post unlimited jobs', 'Featured job listings', 'Resume builder', 'Priority support', 'Profile badge'],
      notIncluded: [],
      cta: 'Upgrade to Pro',
      popular: true,
      disabled: false,
    },
    {
      name: 'Enterprise',
      price: '4999',
      features: ['Everything in Pro', 'Dedicated account manager', 'Bulk job posting', 'API access', 'Team management'],
      notIncluded: [],
      cta: 'Contact Sales',
      popular: false,
      disabled: false,
    },
  ]

  const handleUpgrade = (planName) => {
    if (!user) {
      toast.error('Please login first')
      return
    }
    setSelectedPlan(planName)
    setShowPayment(true)
    setPaymentDone(false)
  }

  const handleConfirmPayment = () => {
    if (user) {
      const updatedUser = { ...user, plan: 'pro' }
      loginUser(updatedUser, localStorage.getItem('token'))
    }
    setPaymentDone(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full mb-4">Pricing</span>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h1>
          <p className="text-gray-500 text-lg">Choose the plan that fits your needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div key={plan.name} className={`relative bg-white rounded-xl p-8 shadow-sm border transition-all ${plan.popular ? 'border-green-500 shadow-lg scale-105' : 'border-gray-100'}`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-green-600 text-white text-xs font-medium rounded-full">Most Popular</div>
              )}
              <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">Rs {plan.price}</span>
                <span className="text-gray-400">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    {f}
                  </li>
                ))}
                {plan.notIncluded.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                    {f}
                  </li>
                ))}
              </ul>
              <button onClick={() => !plan.disabled && handleUpgrade(plan.name)} disabled={plan.disabled} className={`w-full py-3 rounded-lg font-semibold text-sm transition-colors ${plan.disabled ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : plan.popular ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>

      {showPayment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-8 max-w-md w-full shadow-2xl">
            {!paymentDone ? (
              <>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Upgrade to {selectedPlan}</h3>
                <p className="text-gray-500 text-sm mb-6">Send payment of <strong>Rs {selectedPlan === 'Pro' ? '999' : '4,999'}</strong> to:</p>
                <div className="bg-gray-50 rounded-lg p-4 mb-6 space-y-2 text-sm">
                  <p><span className="text-gray-400">Account:</span> <strong>JazzCash / Easypaisa</strong></p>
                  <p><span className="text-gray-400">Number:</span> <strong>03XX-XXXXXXX</strong></p>
                  <p><span className="text-gray-400">Title:</span> <strong>SkillInk Payment</strong></p>
                </div>
                <p className="text-gray-400 text-xs mb-6">After payment, send screenshot on WhatsApp to activate.</p>
                <div className="flex gap-3">
                  <button onClick={() => setShowPayment(false)} className="flex-1 py-3 rounded-lg font-semibold text-sm bg-gray-100 text-gray-600 hover:bg-gray-200">Cancel</button>
                  <button onClick={handleConfirmPayment} className="flex-1 py-3 rounded-lg font-semibold text-sm bg-green-600 text-white hover:bg-green-700">I've Paid</button>
                </div>
              </>
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Payment Received!</h3>
                <p className="text-gray-500 text-sm mb-6">Your <strong className="text-green-600">{selectedPlan} Plan</strong> will activate soon after verification.</p>
                <button onClick={() => setShowPayment(false)} className="w-full py-3 rounded-lg font-semibold text-sm bg-green-600 text-white hover:bg-green-700">Done</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Pricing