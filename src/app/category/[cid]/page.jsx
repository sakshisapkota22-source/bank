"use client"
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'


function page() {
    let {cid}=useParams()
    let [data, setData]=useState([])
        useEffect(()=>{
            fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts?categories=${cid}`).then(a=>a.json()).then(b=>setData(b))
        },[cid])
  return (
    <div>
      <div className="container mx-auto">
            <h2>Category {cid}</h2>
            <div className="grid grid-cols-4 gap-3">
                {data.map((a)=>(
                    <div className='border p-2'>
                        <img src={a.featured_image_src} alt="" />
                        <p className='py-3 font-bold'>{a.title.rendered}</p>
                    </div>
                ))}
            </div>
      </div>
    </div>
  )
}

export default page
