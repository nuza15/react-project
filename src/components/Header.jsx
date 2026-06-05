import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../redux/userSlice";

export default function Header() {
  const location = useLocation();
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Products" },
    { to: "/contact", label: "Contact" },
    { to: "/register", label: "Register" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
        <Link to="/" className="text-lg font-bold">
          React
        </Link>

        <nav className="hidden md:flex gap-3">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-sm px-3 py-1 rounded-md ${
                location.pathname === l.to
                  ? "bg-gray-200 text-black"
                  : "text-gray-500 hover:text-black hover:bg-gray-100"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm bg-gray-100 px-3 py-1 rounded-full">
                {user.name}
              </span>

              <button
                onClick={() => dispatch(logout())}
                className="text-sm px-3 py-1 border rounded-md"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => dispatch(login())}
              className="text-sm px-3 py-1 bg-black text-white rounded-md"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
