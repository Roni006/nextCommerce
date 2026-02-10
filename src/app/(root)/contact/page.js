import React from 'react'

const page = () => {
  return (
    <>
    
    <section class="bg-gray-50">
  <div class="max-w-7xl mx-auto px-4 py-24">

    {/* <!-- Heading --> */}
    <div class="max-w-3xl mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-900">
        Get in Touch
      </h2>
      <p class="mt-4 text-lg text-gray-600">
        Have a project in mind or want to discuss your ideas?  
        Fill out the form or reach out directly.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
      
      {/* <!-- Contact Info --> */}
      <div>
        <h3 class="text-2xl font-semibold text-gray-900 mb-6">
          Contact Information
        </h3>

        <ul class="space-y-4 text-gray-600">
          <li class="flex items-center gap-3">
            <span>📧</span>
            <span>hello@yourdomain.com</span>
          </li>
          <li class="flex items-center gap-3">
            <span>📞</span>
            <span>+880 1234 567890</span>
          </li>
          <li class="flex items-center gap-3">
            <span>📍</span>
            <span>Bangladesh</span>
          </li>
        </ul>

        {/* <!-- Social Links --> */}
        <div class="mt-8">
          <h4 class="text-lg font-semibold text-gray-900 mb-3">
            Follow Me
          </h4>
          <div class="flex gap-4 text-gray-600">
            <a href="#" class="hover:text-black">LinkedIn</a>
            <a href="#" class="hover:text-black">Behance</a>
            <a href="#" class="hover:text-black">GitHub</a>
          </div>
        </div>
      </div>

      {/* <!-- Contact Form --> */}
      <div class="bg-white p-8 rounded-xl shadow-md">
        <form class="space-y-6">
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              placeholder="Your name"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black focus:outline-none"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black focus:outline-none"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Message
            </label>
            <textarea
              rows="5"
              placeholder="Tell me about your project..."
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black focus:outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            class="w-full px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
          >
            Send Message
          </button>

        </form>
      </div>

    </div>

  </div>
</section>

    </>
  )
}

export default page