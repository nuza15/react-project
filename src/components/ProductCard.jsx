import { useDispatch } from "react-redux";
import { addItem } from "../redux/cartSlice";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="bg-white border rounded-xl p-4 space-y-3">
      <div className="text-3xl">{product.emoji}</div>

      <div className="text-xs text-gray-500">{product.category}</div>

      <h3 className="font-semibold">{product.name}</h3>

      <p className="text-sm text-gray-500">{product.description}</p>

      <div className="flex justify-between items-center">
        <span className="font-bold">${product.price}</span>

        <div className="flex gap-2">
          <Link
            to={`/product/${product.id}`}
            className="px-3 py-1 text-sm border rounded-md"
          >
            Details
          </Link>

          <button
            onClick={() => dispatch(addItem(product))}
            className="px-3 py-1 text-sm bg-black text-white rounded-md"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
