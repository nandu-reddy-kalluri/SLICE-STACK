import { Link } from "react-router-dom";
import { FaArrowRight, FaClock, FaStar, FaTruck } from "react-icons/fa";
import { useAuth } from "../context/AuthContext.jsx";

function Home() {
  const { user } = useAuth();

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <section className="grid items-center gap-8 rounded-3xl bg-white p-6 shadow-soft md:grid-cols-2 md:p-10">
        <div>
          <p className="text-sm font-bold uppercase text-brand">Hello, {user?.name}</p>
          <h2 className="mt-3 text-4xl font-black leading-tight text-slate-900">
            Fresh meals delivered fast.
          </h2>
          <p className="mt-4 text-slate-600">
            Browse our simple menu, add food items to your cart, and check your total bill before
            placing an order.
          </p>
          <Link
            to="/menu"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 font-bold text-white"
          >
            View Menu <FaArrowRight />
          </Link>
        </div>

        <img
          className="h-72 w-full rounded-2xl object-cover"
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"
          alt="Food table"
        />
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        <article className="rounded-2xl bg-white p-6 shadow-soft">
          <FaClock className="text-2xl text-brand" />
          <h3 className="mt-3 font-bold">Quick Ordering</h3>
          <p className="mt-1 text-sm text-slate-500">A simple menu and cart flow for easy ordering.</p>
        </article>
        <article className="rounded-2xl bg-white p-6 shadow-soft">
          <FaTruck className="text-2xl text-brand" />
          <h3 className="mt-3 font-bold">Fast Delivery</h3>
          <p className="mt-1 text-sm text-slate-500">Clean food cards with prices and cart actions.</p>
        </article>
        <article className="rounded-2xl bg-white p-6 shadow-soft">
          <FaStar className="text-2xl text-brand" />
          <h3 className="mt-3 font-bold">Good Quality</h3>
          <p className="mt-1 text-sm text-slate-500">Modern responsive interface using Tailwind CSS.</p>
        </article>
      </section>
    </main>
  );
}

export default Home;
