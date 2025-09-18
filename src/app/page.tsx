"use client";

export default function Home() {
  return (
    <div className="text-center p-10">
      <h1 className="text-4xl font-bold text-red-600 mb-4">Welcome to Car World</h1>
      <p className="text-lg text-gray-700 mb-6">
        Explore the latest models of cars with modern designs, luxury interiors, 
        and high performance. Drive your dream today!
      </p>
      <img
        src="car.jpeg"
        alt="Car Showcase"
        className="rounded-lg shadow-lg mx-auto"
      />
    </div>
  );
}
