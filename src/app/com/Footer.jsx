import React from 'react'

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-6 py-10">
        
        <div className="grid gap-8 md:grid-cols-2">
          
          {/* Contact Info */}
          <div className="text-sm leading-relaxed">
            <p className="font-semibold text-white mb-3">
              BankingKhabar Contact Information
            </p>

            <p>सूचना विभाग दर्ता नं : २९१/०७३-७४६६</p>
            <p>फोन नं : <span className="text-white">9851215417</span></p>
            <p>Office नं : <span className="text-white">01-5908911</span></p>
            <p>
              समाचार :{" "}
              <span className="text-white hover:text-red-500 cursor-pointer">
                bankingkhabar72@gmail.com
              </span>
            </p>
            <p>
              विज्ञापन :{" "}
              <span className="text-white hover:text-red-500 cursor-pointer">
                bankingkhabaradv@gmail.com
              </span>
            </p>
          </div>

          {/* Editors */}
          <div className="md:text-right">
            <p className="font-semibold text-white mb-3">
              Editorial Team
            </p>
            <p className="hover:text-white transition">Madhav Nirdosh</p>
            <p className="hover:text-white transition">Sandip B. K</p>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-8 pt-4 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} BankingKhabar. All rights reserved.
        </div>

      </div>
    </footer>
  )
}

export default Footer
