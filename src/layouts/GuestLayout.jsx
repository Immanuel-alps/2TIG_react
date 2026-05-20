import { Outlet, Link } from "react-router-dom";

export default function GuestLayout() {
  return (
    <div className="min-h-screen bg-white font-poppins flex flex-col">
      {/* Navbar / Header - Muncul di semua halaman guest */}
      <nav className="flex justify-between items-center px-10 py-6 sticky top-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-50">
        <div className="font-poppins-ExtraBold text-3xl text-gray-900">
          Sedap<span className="text-hijau">.</span>
        </div>
        <div className="hidden md:flex space-x-8 font-medium text-gray-600">
          <Link to="/guest" className="hover:text-hijau transition">Home</Link>
          <a href="#about" className="hover:text-hijau transition">About</a>
          <a href="#menu" className="hover:text-hijau transition">Menu</a>
        </div>
        <div className="flex items-center space-x-4">
          <Link to="/login" className="text-gray-700 font-semibold hover:text-hijau">Login</Link>
          <Link to="/register" className="bg-hijau text-white px-6 py-2 rounded-full font-semibold hover:bg-green-600 transition shadow-lg">
            Register
          </Link>
        </div>
      </nav>

      {/* Konten Utama Halaman (Hero, About, dll akan masuk ke Outlet) */}
      <main className="flex-grow">
        <Outlet />
      </main>

      

    </div>
  );
}