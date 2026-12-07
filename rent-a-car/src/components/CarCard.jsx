
import { Link } from 'react-router-dom'

function CarCard({ car }) {
  return (
    <Link to={`/cars/${car.id}`}>
      <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition">

        <img
          src={car.image}
          alt={car.name}
          className="w-full h-48 object-cover"
        />

        <div className="p-4">
          <h2 className="text-xl font-bold">{car.name}</h2>

          <p className="text-gray-600 mt-2">
            {car.fuel} | {car.transmission}
          </p>

          <h3 className="text-orange-500 font-bold mt-3">
            ₹{car.price} / day
          </h3>

          <p className="text-blue-600 mt-3">
            View Details →
          </p>
        </div>

      </div>
    </Link>
  )
}

export default CarCard
