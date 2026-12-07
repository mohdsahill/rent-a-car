import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'
import CarCard from '../components/CarCard'

function Home() {

  const [cars, setCars] = useState([])

  useEffect(() => {
    api.get('/cars')
      .then((res) => {
        setCars(res.data)
      })
      .catch((err) => console.log(err))
  }, [])

  return (
    <div className="p-8">

        {/* Welcome Section */}
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold mb-4">
          Welcome to Rent A Car
        </h1>

        <p className="text-gray-600 mb-6">
          Find the perfect car for your journey.
        </p>

        <Link
          to="/cars"
          className="bg-orange-500 text-white px-6 py-3 rounded-lg"
        >
          Explore Cars
        </Link>
      </div>


      
      {/* Featured Cars */}
      <h2 className="text-2xl font-bold mb-6">
        Our Featured Cars
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {cars.slice(0, 3).map((car) => (
          <CarCard key={car.id} car={car} />
        ))}

      </div>

    </div>
  )
}

export default Home