
function About() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">

      <h1 className="text-4xl font-bold text-center">
        About Us
      </h1>

      <p className="text-gray-600 text-center mt-6 leading-7">
        Welcome to Rent A Car! We make car rentals simple,
        affordable and convenient. Whether you are planning
        a family trip, business journey or a weekend getaway,
        we have the right car for your needs.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">

        <div className="bg-gray-100 p-8 rounded-xl">
          <h2 className="text-2xl font-bold mb-4">
            Our Mission
          </h2>

          <p className="text-gray-600">
            Our mission is to provide comfortable and reliable
            rental cars at affordable prices.
          </p>
        </div>

        <div className="bg-gray-100 p-8 rounded-xl">
          <h2 className="text-2xl font-bold mb-4">
            Why Choose Us?
          </h2>

          <p className="text-gray-600">
            We offer different car options, transparent pricing
            and a simple booking experience through WhatsApp.
          </p>
        </div>

      </div>

    </div>
  )
}

export default About
