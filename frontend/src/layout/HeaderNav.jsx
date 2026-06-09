import React, { Component } from 'react'

export class HeaderNav extends Component {
  render() {
    return (
      <>
        {/* header */}
        <header className="absolute top-6 left-0 w-full z-20 px-6 md:px-10">
          <div className="max-w-7xl mx-auto">
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-6 py-4 flex items-center justify-between shadow-xl">
              
              {/* logo*/}
              <div className="flex items-center gap-4">
                <img
                  src={logo}
                  alt="logo"
                  className="w-12 h-12 object-contain"
                />

                <div>
                  <h2 className="text-white font-semibold text-lg leading-none">
                    University Clinic
                  </h2>

                  <p className="text-gray-300 text-sm mt-1">
                    healthcare management system
                  </p>
                </div>
              </div>

              {/* right side */}
              <div className="hidden md:flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-400"></div>

                <p className="text-gray-200 text-sm">
                  system active
                </p>
              </div>
            </div>
          </div>
        </header>
        </>
    )
  }
}

export default HeaderNav
