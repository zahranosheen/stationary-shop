export default function Home() {
  return (
    <div className="relative w-full h-[90vh]">
      
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1588072432836-e10032774350"
        alt="Stationery Shop"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-bold">
          Welcome to Our Stationery Shop
        </h1>
        <p className="mt-6 text-lg md:text-xl max-w-2xl">
          Premium school & office supplies with best quality and affordable prices.
        </p>
        <button className="mt-8 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-lg font-semibold transition">
          Shop Now
        </button>
      </div>
    </div>
  );
}