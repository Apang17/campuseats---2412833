
import { useState } from 'react'
import { validateCheckout } from '../validation.js'

const MAHALLAHS = [
  'Ali',
  'Aminah',
  'Faruq',
  'Asiah',
  'Bilal',
  'Hafsa',
  'Uthman',
  'Zubair'
]

function CheckoutForm({ defaultName = '', onPlaceOrder }) {
  const [values, setValues] = useState({
    name: defaultName,
    mahallah: '',
    pickupTime: ''
  })

  const [errors, setErrors] = useState({})

  // Update the input values whenever the customer types or selects
  function handleChange(event) {
    const { name, value } = event.target

    setValues((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  // Run validation when the customer submits the form
  function handleSubmit(event) {
    event.preventDefault()

    const found = validateCheckout(values)
    setErrors(found)

    // If there are no errors, place the order
    if (Object.keys(found).length === 0) {
      onPlaceOrder(values)
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h3>Checkout</h3>

      {/* Name */}
      <label htmlFor="name">Name</label>
      <input
        id="name"
        name="name"
        value={values.name}
        onChange={handleChange}
      />
      {errors.name && (
        <p className="field-error">{errors.name}</p>
      )}

      {/* Mahallah */}
      <label htmlFor="mahallah">Mahallah</label>
      <select
        id="mahallah"
        name="mahallah"
        value={values.mahallah}
        onChange={handleChange}
      >
        <option value="">Select...</option>
        {MAHALLAHS.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
      {errors.mahallah && (
        <p className="field-error">{errors.mahallah}</p>
      )}

      {/* Pickup time */}
      <label htmlFor="pickupTime">Pickup Time</label>
      <input
        type="time"
        id="pickupTime"
        name="pickupTime"
        value={values.pickupTime}
        onChange={handleChange}
      />
      {errors.pickupTime && (
        <p className="field-error">{errors.pickupTime}</p>
      )}

      <button type="submit" className="btn">
        Place order
      </button>
    </form>
  )
}

export default CheckoutForm
