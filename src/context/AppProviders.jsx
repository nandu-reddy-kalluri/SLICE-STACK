import { AuthProvider } from "./AuthContext.jsx";
import { CartProvider } from "./CartContext.jsx";

export function AppProviders({ children }) {
  return (
    <AuthProvider>
      <CartProvider>{children}</CartProvider>
    </AuthProvider>
  );
}
