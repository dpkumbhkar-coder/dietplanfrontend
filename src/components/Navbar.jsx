import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import {Link} from 'react-router-dom'
import { useAuth } from "../auth/authContext";
const navigation = [
  { name: "Dashboard", href: "/" },
  { name: "Team", href: "/team" },
  { name: "Projects", href: "/projects" },
  { name: "Calendar", href: "/calendar" },
];



export default function Navbar() {
  const [open, setOpen] = useState(false);
  const {token ,logout} = useAuth()
  const handleLogout = ()=>{
       logout()
  }
  return (
    <>
      {/* Top navbar */}
      <header className="bg-gray-800 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="text-lg font-semibold">MyApp</div>

          {/* Desktop navigation */}
          <nav className="hidden md:flex space-x-6 items-center">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="hover:text-gray-300"
              >
                {item.name}
              </Link>
            ))}

            {/* Login button */}
            {
              token ? 
                <button
      onClick={handleLogout}
      className="ml-4 rounded bg-red-600 px-3 py-1 text-sm font-medium text-white hover:bg-red-500"
    >
      Logout
    </button> :
            <Link
            to="/login"
            className="ml-4 rounded bg-indigo-600 px-3 py-1 text-sm font-medium hover:bg-indigo-500"
            >
              Login
            </Link>
            }
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-300 hover:text-white"
            onClick={() => setOpen(true)}
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-gray-900 text-white transform transition-transform duration-300 md:hidden
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-white/10">
          <span className="font-semibold">Menu</span>
          <button onClick={() => setOpen(false)}>
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Drawer links */}
        <nav className="p-4 space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block rounded px-3 py-2 hover:bg-white/10"
              onClick={() => setOpen(false)}
            >
              {item.name}
            </Link>
          ))}

          {/* Login button */}
          {
            token ? 
                <button
      onClick={handleLogout}
      className="ml-4 rounded bg-red-600 px-3 py-1 text-sm font-medium text-white hover:bg-red-500"
    >
      Logout
    </button> :
          <Link
          to="/login"
          className="block mt-4 rounded bg-indigo-600 px-3 py-2 text-center font-medium hover:bg-indigo-500"
          onClick={() => setOpen(false)}
          >
            Login
          </Link>
          }
        </nav>
      </aside>
    </>
  );
}
