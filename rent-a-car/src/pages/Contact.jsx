
function Contact() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">

      <h1 className="text-4xl font-bold text-center">
        Contact Us
      </h1>

      <p className="text-gray-600 text-center mt-4">
        Have questions about renting a car? Get in touch with us.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12">

        <div className="bg-gray-100 p-8 rounded-xl">

          <h2 className="text-2xl font-bold mb-6">
            Get In Touch
          </h2>

          <p className="mb-4">
            <strong>Phone:</strong> +91 7907204536
          </p>

          <p className="mb-4">
            <strong>Email:</strong> rentacar@gmail.com
          </p>

          <p>
            <strong>Location:</strong> Kerala, India
          </p>

        </div>

        <div className="bg-gray-100 p-8 rounded-xl">

          <h2 className="text-2xl font-bold mb-6">
            Need a Car?
          </h2>

          <p className="text-gray-600 mb-6">
            Browse our available cars and contact us through WhatsApp
            to make your booking.
          </p>

          <a
            href="https://wa.me/917907204536"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg"
          >
            Contact on WhatsApp
          </a>

        </div>

      </div>

    </div>
  )
}

export default Contact
