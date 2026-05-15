export const BURGER_API_URL = "https://free-food-menus-api-two.vercel.app/burgers";
export const getFoodName = (food) => food?.name || food?.title || "Untitled food";

export const getFoodDescription = (food) => food?.dsc || food?.description || "";

export const getFoodImage = (food) =>
  food?.img ||
  food?.image ||
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80";

export const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);
