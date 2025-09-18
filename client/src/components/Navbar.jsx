import React from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import search from "../assets/search.png";
import shoppingCart from "../assets/shopping-cart.png";
import menu from "../assets/menu.png";
import { useAppContext } from "../context/AppContext";

const Navbar = () => {
  const [open, setOpen] = React.useState(false);
  const { user, setUser, setShowUserLogin, navigate } = useAppContext();

  //   Logout function
  const logout = async () => {
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">
      <NavLink to="/" className="text-2xl font-bold --color-primary">
        <img src={logo} alt="Logo" className="h-6" />
      </NavLink>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-7">
        <NavLink
          to="/"
          className="text-gray-600 hover:primary"
          onClick={() => setOpen(false)}
        >
          Home
        </NavLink>
        <NavLink
          to="/products"
          className="text-gray-600 hover:primary"
          onClick={() => setOpen(false)}
        >
          Todos os Produtos
        </NavLink>
        <NavLink
          to="/orders"
          className="text-gray-600 hover:primary"
          onClick={() => setOpen(false)}
        >
          Meus Pedidos
        </NavLink>

        <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
          <input
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            type="text"
            placeholder="Pesquisar produtos"
          />
          <img src={search} alt="Search" className="w-4 h-4" />
        </div>

        <div className="relative cursor-pointer">
          <img src={shoppingCart} alt="Shopping Cart" className="w-5 h-5" />
          <button className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[18px] h-[18px] rounded-full">
            3
          </button>
        </div>

        <button className="cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dark transition text-white rounded-full">
          Login
        </button>
      </div>

      <button
        onClick={() => (open ? setOpen(false) : setOpen(true))}
        aria-label="Menu"
        className="sm:hidden"
      >
        {/* Menu Icon */}
        <img src={menu} alt="Menu" className="w-6 h-6" />
      </button>

      {/* Mobile Menu */}
      <div
        className={`${
          open ? "flex" : "hidden"
        } absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden`}
      >
        <NavLink to="/" className="block" onClick={() => setOpen(false)}>
          Home
        </NavLink>
        <NavLink
          to="/products"
          className="block"
          onClick={() => setOpen(false)}
        >
          Todos os Produtos
        </NavLink>
        {/* Meus Pedidos */}
        {user && (
          <NavLink
            to="/orders"
            className="block"
            onClick={() => setOpen(false)}
          >
            Meus Pedidos
          </NavLink>
        )}
        <NavLink to="/orders" className="block" onClick={() => setOpen(false)}>
          Meus Pedidos
        </NavLink>

        {/* Login / Logout Button */}
        {!user ? (
          <button
            className="cursor-pointer px-6 py-2 mt-2 bg-primary hover:bg-primary-dark transition text-white rounded-full text-sm"
            onClick={() => {
              setOpen(false);
              setShowUserLogin(true);
            }}
          >
            Login
          </button>
        ) : (
          <button className="cursor-pointer px-6 py-2 mt-2 bg-primary hover:bg-primary-dark transition text-white rounded-full text-sm" onClick={logout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
