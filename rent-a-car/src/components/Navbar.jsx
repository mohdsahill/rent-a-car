import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-8 py-5 flex justify-between items-center">

      <h1 className="text-2xl font-bold">
        RENT A CAR<span className="text-orange-500">.</span>
      </h1>

      <div className="flex gap-8">
        <Link to="/">Home</Link>
        <Link to="/cars">Cars</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

    </nav>
  )
}

export default Navbar