import React from 'react'
import { Link } from 'react-router-dom'


const WelcomePage = () => {
  return (
    <div>
      <section>
        <div
          className="relative h-screen bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)",
          }}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/70"></div>

          {/* Content */}
          <div className="relative z-10 flex h-full items-center justify-center px-6">
            <div className="max-w-3xl text-center">
              {/* Small Heading */}
              <p className="text-amber-400 text-xl md:text-2xl italic">
                Welcome to
              </p>

              {/* Main Heading */}
              <h1 className="mt-2 text-5xl md:text-7xl font-extrabold text-white">
                Restaurant
              </h1>

              {/* Subtitle */}
              <h2 className="mt-2 text-3xl md:text-5xl text-amber-400 font-light">
                Shopping List
              </h2>

              {/* Description */}
              <p className="mt-6 text-gray-300 text-lg md:text-xl leading-relaxed">
                Organize your restaurant groceries, supplies, and inventory in
                one place. Never run out of ingredients again.
              </p>

              {/* Buttons */}
              <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">
                <Link to="/register">
                  <button className="rounded-lg bg-amber-500 px-8 py-4 text-lg font-semibold text-black shadow-lg transition duration-300 hover:scale-105 hover:bg-amber-400">
                    Register to create an account
                  </button>
                </Link>
                <Link to="/login">
                  <button className="rounded-lg border-2 border-amber-500 px-8 py-4 text-lg font-semibold text-white transition duration-300 hover:scale-105 hover:bg-amber-500 hover:text-black">
                    Login
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default WelcomePage