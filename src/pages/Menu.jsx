import { useEffect, useMemo, useState } from "react";
import FoodCard from "../components/FoodCard.jsx";
import { getFoodName } from "../data/foodItems.js";
import { fetchBurgers } from "../services/burgerService.js";

function Menu() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadBurgers = async () => {
      try {
        setLoading(true);
        setError("");
        const burgers = await fetchBurgers();
        setFoods(burgers);
      } catch {
        setError("Menu could not be loaded. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    loadBurgers();
  }, []);

  const filteredFoods = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return foods;

    return foods.filter((food) => getFoodName(food).toLowerCase().includes(query));
  }, [foods, search]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 grid gap-5 md:grid-cols-[1fr_360px] md:items-end">
        <div>
          <p className="text-sm font-bold uppercase text-brand">Burger Menu</p>
          <h2 className="mt-2 text-3xl font-black text-slate-900">Choose your burger</h2>
          <p className="mt-2 text-slate-500">
            Burger items are fetched from the API. Search filters by food name in real time.
          </p>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">Search burgers</span>
          <input
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none shadow-sm transition duration-200 focus:border-brand focus:ring-4 focus:ring-red-100"
            type="search"
            placeholder="Search by name..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      </div>

      {loading && <p className="rounded-2xl bg-white p-6 text-center font-semibold shadow-soft">Loading menu...</p>}

      {error && !loading && (
        <p className="rounded-2xl bg-red-50 p-6 text-center font-semibold text-brand">{error}</p>
      )}

      {!loading && !error && filteredFoods.length === 0 && (
        <p className="rounded-2xl bg-white p-6 text-center font-semibold shadow-soft">
          No burgers found for your search.
        </p>
      )}

      {!loading && !error && filteredFoods.length > 0 && (
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredFoods.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </section>
      )}
    </main>
  );
}

export default Menu;
