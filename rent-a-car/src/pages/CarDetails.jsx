
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../services/api'

function CarDetails() {

    const { id } = useParams()

    const [car, setCar] = useState(null)
    const [pickupDate, setPickupDate] = useState('')
    const [returnDate, setReturnDate] = useState('')

    useEffect(() => {
        api.get(`/cars/${id}`)
            .then((res) => {
                setCar(res.data)
            })
            .catch((err) => console.log(err))
    }, [id])

    const totalDays =
        pickupDate && returnDate && returnDate > pickupDate
            ? (new Date(returnDate) - new Date(pickupDate)) / (1000 * 60 * 60 * 24)
            : 0

    const totalPrice = totalDays * (car?.price || 0)

    const bookNow = () => {

        // Check whether dates are selected
        if (!pickupDate || !returnDate) {
            alert('Please select pickup and return dates')
            return
        }

        // Check return date
        if (returnDate <= pickupDate) {
            alert('Return date must be after pickup date')
            return
        }

        // Calculate rental days
        const pickup = new Date(pickupDate)
        const returning = new Date(returnDate)

        const timeDifference = returning - pickup

        const totalDays = timeDifference / (1000 * 60 * 60 * 24)

        // Calculate total price
        const totalPrice = totalDays * car.price

        const phoneNumber = '917907204536'

        const message = `Hello, I want to book ${car.name}.

Pickup Date: ${pickupDate}
Return Date: ${returnDate}

Price per day: ₹${car.price}
Total days: ${totalDays}
Total Price: ₹${totalPrice}`

        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

        window.open(url, '_blank')
    }

      if (!car) {
         return <h2 className="text-center mt-10">
    Loading car details...
          </h2>
     }

    return (
        <div className="max-w-5xl mx-auto p-8">

            <Link
                to="/cars"
                className=" bg-orange-500 text-white px-5 py-2 rounded-lg">
                Back
            </Link>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                <img
                    src={car.image}
                    alt={car.name}
                    className="w-full mt-5 h-80 object-cover rounded-lg"
                />

                <div>

                    <h1 className="text-3xl font-bold">
                        {car.name}
                    </h1>

                    <h2 className="text-orange-500 text-2xl font-bold mt-4">
                        ₹{car.price} / day
                    </h2>

                    <p className="mt-4 text-gray-600">
                        {car.description}
                    </p>

                    <div className="mt-6 space-y-3">
                        <p><strong>Brand:</strong> {car.brand}</p>
                        <p><strong>Fuel:</strong> {car.fuel}</p>
                        <p><strong>Transmission:</strong> {car.transmission}</p>
                        <p><strong>Seats:</strong> {car.seats}</p>
                    </div>

                    {/* Booking dates */}
                    <div className="mt-6 space-y-4">

                        <div>
                            <label className="block font-medium mb-2">
                                Pickup Date
                            </label>

                            <input
                                type="date"
                                value={pickupDate}
                                onChange={(e) => setPickupDate(e.target.value)}
                                className="border p-3 rounded-lg w-full"
                            />
                        </div>

                        <div>
                            <label className="block font-medium mb-2">
                                Return Date
                            </label>

                            <input
                                type="date"
                                value={returnDate}
                                onChange={(e) => setReturnDate(e.target.value)}
                                className="border p-3 rounded-lg w-full"
                            />
                        </div>

                    </div>

                    {totalDays > 0 && (
                        <div className="mt-6 bg-gray-100 p-4 rounded-lg">

                            <p className="text-gray-600">
                                Total Days: {totalDays}
                            </p>

                            <h2 className="text-xl font-bold text-orange-500 mt-2">
                                Total Price: ₹{totalPrice}
                            </h2>

                        </div>
                    )}

                    <button
                        onClick={bookNow}
                        className="bg-orange-500 text-white px-6 py-3 rounded-lg mt-6"
                    >
                        Book Now
                    </button>

                </div>

            </div>
        </div>
    )
}

export default CarDetails
