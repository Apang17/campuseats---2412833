import { useState } from 'react';
import { useSubscription } from '../hooks/useSubscription.js';
import {
  subscribeToMenu,
  addMenuItem,
  setItemAvailable,
  deleteMenuItem,
} from '../services/vendors.js';

const EMPTY = {
  name: '',
  description: '',
  price: '',
  category: '',
  photoUrl: '',
};

const FORM_FIELDS = ['name', 'description', 'price', 'category', 'photoUrl'];

export default function MenuManager({ vendorId }) {
  const { data: menu } = useSubscription(subscribeToMenu, [vendorId], []);
  const [values, setValues] = useState(EMPTY);
  const [error, setError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleAdd(e) {
    e.preventDefault();
    const price = Number(values.price);

    if (!values.name.trim() || !(price > 0)) {
      setError('Name and a price above 0 are required.');
      return;
    }

    setError('');

    try {
      await addMenuItem(vendorId, {
        ...values,
        name: values.name.trim(),
        price,
      });
      setValues(EMPTY);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => (
          <li key={item.id} className="cart-line">
            <p className="cart-name">
              {item.name} · RM {Number(item.price).toFixed(2)}
            </p>

            <label>
              <input
                type="checkbox"
                checked={item.available}
                onChange={(e) => setItemAvailable(vendorId, item.id, e.target.checked)}
              />
              {' '}Available
            </label>

            <button
              type="button"
              className="link danger"
              onClick={() => deleteMenuItem(vendorId, item.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>

        {FORM_FIELDS.map((field) => (
          <input
            key={field}
            name={field}
            placeholder={field === 'photoUrl' ? 'Photo link (optional)' : field}
            type={field === 'price' ? 'number' : 'text'}
            value={values[field]}
            onChange={handleChange}
          />
        ))}

        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn">
          Add item
        </button>
      </form>
    </div>
  );
}