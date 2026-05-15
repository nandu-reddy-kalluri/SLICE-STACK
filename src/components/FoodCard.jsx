import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CartContext.jsx";
import { formatCurrency, getFoodDescription, getFoodImage, getFoodName } from "../data/foodItems.js";

function FoodCard({ food }) {
  const { addToCart } = useCart();
  const name = getFoodName(food);
  const description = getFoodDescription(food);
  const image = getFoodImage(food);

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <img className="h-44 w-full object-cover" src={image} alt={name} />
      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{name}</h3>
          {description && <p className="mt-2 line-clamp-2 text-sm text-slate-500">{description}</p>}
          <p className="mt-1 text-xl font-black text-brand">{formatCurrency(food.price)}</p>
        </div>

        <button
          type="button"
          onClick={() => addToCart(food)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 font-bold text-white shadow-md transition duration-200 hover:bg-red-500"
        >
          <FaShoppingCart />
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default FoodCard;
