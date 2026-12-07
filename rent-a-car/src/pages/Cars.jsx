import { useEffect, useState } from 'react'
import api from '../services/api'
import CarCard from '../components/CarCard'

function Cars() {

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

      <h1 className="text-3xl font-bold mb-8">
        Available Cars
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}

      </div>

    </div>
  )
}

export default Cars