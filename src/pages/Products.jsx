import { products } from "../data";
import ProductList from "../components/ProductList";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../redux/cartSlice";

export default function Products() {
  const cart = useSelector((s) => s.cart.items);
  const dispatch = useDispatch();

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Products</h1>

        <button
          onClick={() => dispatch(clearCart())}
          className="px-3 py-1 bg-red-500 text-white rounded-md"
        >
          Clear
        </button>
      </div>

      <ProductList products={products} />

      <p className="text-sm text-gray-500">
        {cart.length === 0 ? "Empty cart" : `${cart.length} items`}
      </p>
    </div>
  );
}
