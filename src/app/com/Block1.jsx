"use client"
import React, { useEffect, useState } from 'react'

function Block1(props) {
    let [data, setData] = useState([])
    let [category, setCategory] = useState([])
  
    useEffect(() => {
  
      fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts?categories=${props.id}`)
        .then(a => a.json())
        .then(b => setCategory(b))
    }, [props.id])
  return (
    <>{/* Category Section */}
      <section className="py-10 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">
            Category List of {props.title}
          </h2>

          <div className="grid gap-5 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {category.slice(0, 5).map((a) => (
              <div
                key={a.id}
                className="text-center group cursor-pointer"
              >
                <div className="overflow-hidden rounded-lg shadow">
                  <img
                    className="w-full h-32 object-cover group-hover:scale-110 transition"
                    src={a.featured_image_src}
                    alt=""
                  />
                </div>
                <p className="mt-3 text-lg font-semibold text-gray-700 group-hover:text-red-600 transition">
                  {a.title.rendered}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Block1
