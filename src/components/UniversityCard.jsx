export default function UniversityCard({ uni }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition">
      <img
        src={uni.image}
        alt={uni.name}
        className="h-56 w-full object-cover"
      />

      <div className="p-5">
        <h2 className="text-xl font-bold">{uni.name}</h2>

        <p className="text-blue-500">{uni.location}</p>

        <p className="text-gray-600 mt-3">
          {uni.description}
        </p>
      </div>
    </div>
  );
}