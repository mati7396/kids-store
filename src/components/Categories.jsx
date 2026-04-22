export default function Categories() {
  return (
    <section className="grid grid-cols-3 gap-6 mx-8">
      
      {/* Big Card */}
      <div className="col-span-2 bg-pink-300 rounded-3xl p-6 h-48 flex flex-col justify-end">
        <h2 className="text-xl font-bold">Clothes</h2>
        <button className="mt-2 bg-white px-4 py-1 rounded-full text-sm">
          Explore Collection
        </button>
      </div>

      {/* Small Cards */}
      <div className="flex flex-col gap-6">
        <div className="bg-yellow-300 p-4 rounded-3xl h-20 flex items-center font-semibold">
          Shoes
        </div>

        <div className="bg-blue-300 p-4 rounded-3xl h-20 flex items-center font-semibold">
          Accessories
        </div>
      </div>

    </section>
  );
}