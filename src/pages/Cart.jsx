import { useState } from "react";
import { Link } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import OrderSuccessModal from "../components/OrderSuccessModal.jsx";
import { useCart } from "../context/CartContext.jsx";
import { formatCurrency } from "../data/foodItems.js";

function Cart() {
  const { cartItems, totalAmount, removeFromCart, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const placeOrder = () => {
    setOrderPlaced(true);
    clearCart();
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      {orderPlaced && <OrderSuccessModal />}

      <div className="mb-8">
        <p className="text-sm font-bold uppercase text-brand">Cart</p>
        <h2 className="mt-2 text-3xl font-black text-slate-900">Your cart items</h2>
      </div>

      {cartItems.length === 0 ? (
        <section className="rounded-3xl bg-white p-10 text-center shadow-soft">
          <h3 className="text-2xl font-black text-slate-900">Your cart is empty</h3>
          <p className="mt-2 text-slate-500">Add food items from the menu to see them here.</p>
          <Link
            to="/menu"
            className="mt-6 inline-flex rounded-xl bg-brand px-5 py-3 font-bold text-white"
          >
            Go to Menu
          </Link>
        </section>
      ) : (
        <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <article
                key={item.id}
                className="grid gap-4 rounded-2xl bg-white p-5 shadow-soft sm:grid-cols-[90px_1fr_auto]"
              >
                <img className="h-24 w-24 rounded-xl object-cover" src={item.image} alt={item.name} />
                <div>
                  <h3 className="font-bold text-slate-900">{item.name}</h3>
                  {item.description && <p className="mt-1 text-sm text-slate-500">{item.description}</p>}
                  <p className="mt-1 text-slate-500">Price: {formatCurrency(item.price)}</p>
                  <p className="mt-1 text-slate-500">Quantity: {item.quantity}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-red-50 px-4 font-bold text-brand"
                >
                  <FaTrash /> Remove
                </button>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-2xl bg-white p-6 shadow-soft">
            <h3 className="text-xl font-black text-slate-900">Bill Summary</h3>
            <div className="mt-5 space-y-3">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between gap-4 text-sm text-slate-600">
                  <span>
                    {item.name} x {item.quantity}
                  </span>
                  <span>{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex justify-between border-t border-slate-200 pt-5 text-lg font-black">
              <span>Total</span>
              <span className="text-brand">{formatCurrency(totalAmount)}</span>
            </div>
            <button
              type="button"
              onClick={placeOrder}
              className="mt-6 w-full rounded-xl bg-brand px-5 py-3 font-bold text-white shadow-md transition duration-200 hover:bg-red-500"
            >
              Place Order
            </button>
          </aside>
        </section>
      )}
    </main>
  );
}

export default Cart;
