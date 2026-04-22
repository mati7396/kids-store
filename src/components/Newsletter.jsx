export default function Newsletter() {
  return (
    <section className="mx-8 mt-10 bg-yellow-300 p-10 rounded-3xl text-center">
      <h2 className="text-2xl font-bold">Join the Playground</h2>
      <p className="mt-2">Get 15% off your first order</p>

      <div className="mt-4 flex justify-center gap-2">
        <input
          className="px-4 py-2 rounded-full outline-none"
          placeholder="Your email"
        />
        <button className="bg-black text-white px-6 py-2 rounded-full">
          Join Now
        </button>
      </div>
    </section>
  );
}