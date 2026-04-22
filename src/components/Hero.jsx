export default function Hero() {
  return (
    <section className="flex justify-between items-center bg-blue-200 m-8 p-10 rounded-3xl">
      
      <div className="max-w-md">
        <h1 className="text-4xl font-bold leading-tight">
          Styles as <span className="text-yellow-500">Sweet</span><br />
          as They Are!
        </h1>

        <p className="mt-4 text-gray-700">
          Explore our new collection of playful and colorful outfits for kids.
        </p>

        <button className="mt-6 bg-yellow-500 text-white px-6 py-2 rounded-full">
          Shop Now
        </button>
      </div>

      <img
        src="https://i.imgur.com/3ZQ3Z4F.png"
        className="w-48 rounded-2xl"
      />
    </section>
  );
}