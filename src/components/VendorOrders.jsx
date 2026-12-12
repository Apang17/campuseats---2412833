import { useSubscription } from '../hooks/useSubscription.js';
import { subscribeToVendorOrders, updateOrderStatus, STATUSES } from '../services/orders.js';

export default function VendorOrders({ ownerUid }) {
  const { data: orders } = useSubscription(subscribeToVendorOrders, [ownerUid], []);
  const activeOrders = orders.filter((order) => order.status !== 'Collected');

  return (
    <div className="card">
      <h3>Incoming orders ({activeOrders.length})</h3>

      <ul className="cart-list">
        {activeOrders.map((order) => {
          const next = STATUSES[STATUSES.indexOf(order.status) + 1];

          return (
            <li key={order.id} className="cart-line">
              <p className="cart-name">
                {order.studentName} · {order.pickupTime}
              </p>

              <p className="muted">
                {order.items.map((item) => `${item.qty}× ${item.name}`).join(', ')}
              </p>

              <p className="tag">{order.status}</p>

              {next && (
                <button
                  className="btn btn-small"
                  onClick={() => updateOrderStatus(order.id, next)}
                >
                  Mark {next}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}