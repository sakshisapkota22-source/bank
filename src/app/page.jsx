"use client"

import React, { useEffect, useState } from 'react'
import Block1 from './com/Block1'

function page() {
  let [data, setData] = useState([])
  let [category, setCategory] = useState([])

  useEffect(() => {
    fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts`)
      .then(a => a.json())
      .then(b => setData(b))

    fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts?categories=89`)
      .then(a => a.json())
      .then(b => setCategory(b))
  }, [])

  return (
    <div className="bg-gray-50">
      
      {/* Posts Section */}
      <section className="py-10">
        <div className="container mx-auto px-4">
          <div className="">
            {data.map((a) => (
              <div
                key={a.id}
                className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden p-5 my-6 text-center"
              >
                <img
                  className="w-full object-cover"
                  src={a.featured_image_src}
                  alt=""
                />
                <div className="p-5 text-center">
                  <p className="font-semibold text-gray-800 leading-snug line-clamp-2">
                    {a.title.rendered}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
     <Block1 title="अटो-मार्केट" id="207"/> 
     <Block1 title="अन्तर्राष्ट्रिय बैंकिङ" id="71"/>   
     <Block1 title="अटो-मार्केट" id="207"/>   
     <Block1 title="अक्यापिटल मार्केट" id="10"/>       
    </div>
  )
}

export default page
