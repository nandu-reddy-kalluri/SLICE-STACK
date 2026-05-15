import { NavLink, useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const linkClass = ({ isActive }) =>
  `rounded-xl px-3 py-2 text-sm font-semibold transition duration-200 ${
    isActive ? "bg-brand text-white shadow-md" : "text-slate-700 hover:bg-slate-100 hover:text-brand"
  }`;

function Navbar() {
  const { cartCount } = useCart();
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div>
          <h1 className="text-xl font-black text-brand">Slice n&apos; Stack</h1>
          <p className="hidden text-xs text-slate-500 sm:block">Food ordering app</p>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <NavLink to="/home" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/menu" className={linkClass}>
            Menu
          </NavLink>
          <NavLink to="/cart" className={linkClass}>
            Cart
          </NavLink>

          <button
            type="button"
            onClick={() => navigate("/cart")}
            className="relative rounded-xl bg-ink p-3 text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-slate-700"
            aria-label="Open cart"
          >
            <FaShoppingCart />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 grid h-6 min-w-6 place-items-center rounded-full bg-brand px-1 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          <div className="hidden text-right md:block">
            <p className="text-xs text-slate-500">Logged in as</p>
            <p className="max-w-32 truncate text-sm font-semibold text-slate-800">{user?.name}</p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition duration-200 hover:bg-slate-100 hover:text-brand"
          >
            Logout
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
