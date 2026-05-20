import { Link } from "react-router-dom";
import { FaUtensils, FaStar, FaArrowRight } from "react-icons/fa";
import productData from "../products.json";
import testimonialData from "../testimonials.json";

export default function Guest() {
  return (
    <div className="bg-white font-poppins">
      {/* 2. Hero / Banner */}
      <section id="home" className="flex flex-col md:flex-row items-center px-10 py-20 bg-gray-50">
        <div className="md:w-1/2 space-y-6">
          <span className="bg-green-100 text-hijau px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
            Healthy & Fresh Food
          </span>
          <h1 className="text-5xl md:text-7xl font-poppins-ExtraBold leading-tight text-gray-900">
            Nikmati Kelezatan <br /> <span className="text-hijau">Tiada Tara.</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-md">
            Pesan makanan favoritmu dari restoran terbaik dengan pelayanan super cepat dan higienis.
          </p>
          <div className="flex space-x-4">
            <button className="bg-hijau text-white px-8 py-4 rounded-xl font-bold shadow-xl hover:scale-105 transition">
              Pesan Sekarang
            </button>
            <button className="border border-gray-300 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition">
              Lihat Menu
            </button>
          </div>
        </div>
        <div className="md:w-1/2 mt-10 md:mt-0">
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop" 
            alt="Hero Food" 
            className="rounded-3xl shadow-2xl rotate-2 hover:rotate-0 transition duration-500"
          />
        </div>
      </section>

      {/* 3. Tentang Sedap (About) */}
      <section id="about" className="px-10 py-20 flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2">
            <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&auto=format&fit=crop" className="rounded-2xl h-64 w-full object-cover" />
                <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500&auto=format&fit=crop" className="rounded-2xl h-64 w-full object-cover mt-8" />
            </div>
        </div>
        <div className="md:w-1/2 space-y-5">
          <h2 className="text-4xl font-bold text-gray-800">Kenapa Memilih Sedap?</h2>
          <p className="text-gray-600 leading-relaxed">
            Kami bekerja sama dengan ratusan koki profesional untuk memastikan setiap hidangan yang sampai ke meja Anda adalah karya seni yang lezat dan bergizi.
          </p>
          <ul className="space-y-3">
            <li className="flex items-center text-gray-700 font-medium"><FaUtensils className="text-hijau mr-3"/> Bahan Baku Organik & Segar</li>
            <li className="flex items-center text-gray-700 font-medium"><FaUtensils className="text-hijau mr-3"/> Pengiriman Kurang dari 30 Menit</li>
            <li className="flex items-center text-gray-700 font-medium"><FaUtensils className="text-hijau mr-3"/> Koki Bersertifikat Internasional</li>
          </ul>
        </div>
      </section>

      {/* 4. Produk Unggulan */}
      <section id="menu" className="px-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-poppins-ExtraBold">Produk <span className="text-hijau">Unggulan</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {productData.map((product) => (
            <div key={product.id} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition group">
              <img src={product.image} className="rounded-2xl w-full h-52 object-cover" alt={product.name} />
              <div className="mt-5 px-2">
                <h3 className="font-bold text-xl text-gray-800">{product.name}</h3>
                <p className="text-hijau font-poppins-ExtraBold mt-2 text-lg">Rp {product.price.toLocaleString('id-ID')}</p>
                <button className="w-full mt-4 py-2 border border-hijau text-hijau rounded-xl font-bold group-hover:bg-hijau group-hover:text-white transition">Tambah ke Keranjang</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Ulasan Pengguna */}
      <section id="reviews" className="px-10 py-20 bg-green-50 rounded-[3rem] mx-10 border border-green-100">
        <div className="text-center mb-16">
          <span className="text-hijau font-bold uppercase tracking-widest text-sm">Testimoni</span>
          <h2 className="text-4xl font-poppins-ExtraBold text-gray-900 mt-2">Dengarkan Kata <span className="text-hijau">Pelanggan Setia</span></h2>
          <p className="text-gray-600 mt-3 max-w-lg mx-auto">Kami bangga menjadi bagian dari kebahagiaan kuliner mereka. Berikut adalah pengalaman mereka.</p>
        </div>

        {/* Gunakan Grid agar lebih rapi dan serasi dengan produk */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialData.slice(0, 5).map((testi, index) => (
            <div key={testi.id} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:border-green-200 transition duration-300 relative">
              {/* Petik dua sebagai dekorasi (menggunakan warna hijau sangat muda) */}
              <span className="absolute top-6 right-8 text-7xl text-green-100 font-serif leading-none">“</span>
              
              {/* Rating Bintang */}
              <div className="flex text-yellow-400 mb-6 text-sm relative z-10">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className={i < testi.rating ? "text-yellow-400" : "text-gray-200"} />
                ))}
              </div>

              {/* Isi Komentar (Gunakan teks hijau gelap agar kontras tapi tetap tema hijau) */}
              <p className="text-green-900 leading-relaxed italic mb-8 relative z-10">
                "{testi.comment}"
              </p>

              {/* Profil Pengguna */}
              <div className="flex items-center space-x-4 border-t border-gray-100 pt-6">
                <img 
                  src={`https://avatar.iran.liara.run/public/${index + 20}`} // Gunakan avatar generator
                  className="w-14 h-14 rounded-full border-4 border-green-100" 
                  alt={testi.name}
                />
                <div>
                  <span className="font-bold text-gray-900 text-lg block">{testi.name}</span>
                  <span className="text-hijau text-xs font-semibold uppercase tracking-wider">Verifikas Pelanggan</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Footer */}
      <footer className="bg-white border-t border-gray-100 px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <h3 className="font-poppins-ExtraBold text-2xl">Sedap<span className="text-hijau">.</span></h3>
            <p className="text-gray-500 text-sm leading-relaxed">Platform nomor satu untuk memesan makanan berkualitas tinggi dengan kecepatan cahaya.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="text-gray-500 space-y-2 text-sm">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="text-gray-500 space-y-2 text-sm">
              <li><a href="#">Catering</a></li>
              <li><a href="#">Home Delivery</a></li>
              <li><a href="#">Organic Food</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Newsletter</h4>
            <div className="flex">
                <input type="text" placeholder="Email kamu" className="bg-gray-100 border-none rounded-l-lg p-2 w-full focus:ring-1 ring-hijau outline-none" />
                <button className="bg-hijau text-white px-4 rounded-r-lg">Join</button>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-50 text-center text-gray-400 text-xs">
          © 2025 Sedap Restaurant Admin Dashboard. All Right Reserved
        </div>
      </footer>
    </div>
  );
}