// src/components/settings/SubscriptionSettings.jsx
import Button from '../common/Button'
import { FaCheckCircle } from 'react-icons/fa'

const SubscriptionSettings = ({ currentPlan, onChangePlan }) => {
  const plans = [
    { name: 'BASIC', price: 'Free', features: ['5 active projects', 'Email support', 'Basic analytics'] },
    { name: 'PRO', price: '$29/month', features: ['Unlimited projects', 'Priority support', 'Advanced analytics', 'Team members (up to 5)'] }
  ]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <h2 className="text-2xl font-bold mb-4">Subscription Plan</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {plans.map(plan => (
          <div
            key={plan.name}
            className={`border rounded-xl p-4 transition ${
              currentPlan === plan.name
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                : 'border-gray-200 dark:border-gray-700'
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="text-2xl font-semibold mt-1">{plan.price}</p>
              </div>
              {currentPlan === plan.name && <FaCheckCircle className="text-blue-500 text-xl" />}
            </div>
            <ul className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2">• {feature}</li>
              ))}
            </ul>
            <Button
              variant={currentPlan === plan.name ? 'secondary' : 'primary'}
              className="w-full mt-4"
              onClick={() => onChangePlan(plan.name)}
              disabled={currentPlan === plan.name}
            >
              {currentPlan === plan.name ? 'Current Plan' : `Switch to ${plan.name}`}
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SubscriptionSettings