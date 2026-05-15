import { useNavigate } from "react-router-dom";

function OrderSuccessModal() {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 px-4 backdrop-blur-sm">
      <section className="animate-pop-in w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-green-100 text-4xl">
          ✅
        </div>
        <h2 className="mt-6 text-2xl font-black text-slate-900">Order Placed Successfully</h2>
        <p className="mt-3 text-slate-500">Thank you for ordering!</p>
        <button
          type="button"
          onClick={() => navigate("/menu")}
          className="mt-7 w-full rounded-xl bg-brand px-5 py-3 font-bold text-white shadow-md transition duration-200 hover:bg-red-500"
        >
          Continue Shopping
        </button>
      </section>
    </div>
  );
}

export default OrderSuccessModal;
