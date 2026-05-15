import { BURGER_API_URL } from "../data/foodItems.js";

export async function fetchBurgers() {
  const response = await fetch(BURGER_API_URL);

  if (!response.ok) {
    throw new Error("Unable to fetch burger menu.");
  }

  const data = await response.json();
  return Array.isArray(data) ? data : [];
}
