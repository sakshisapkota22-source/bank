"use client"
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
function Header() {
    let [data, setData]=useState([])
    useEffect(()=>{
        fetch(`https://bankingkhabar.com/wp-json/wp/v2/categories`).then(a=>a.json()).then(b=>setData(b))
    }, [])
  return (
    <>
      <section className='bg-[#2d0291] text-white py-2'>
        <div className="container mx-auto flex justify-between items-center">
            <p>वि सं २०८२ माघ २३ </p>
            <ul className='flex gap-2'>
                <li><FaFacebook /></li>
                <li><FaTwitter /></li>
            </ul>
        </div>
      </section>
      <header className='py-3'>
        <div className="container mx-auto">
            <img className='w-[340px]' src="https://bankingkhabar.com/wp-content/uploads/2022/11/banking-logo.jpg" alt="" />
        </div>
      </header>

      <nav className='bg-[#2d0291] text-white py-3'>
        <div className="container mx-auto">
            <ul className='flex gap-6 justify-between'>
                <li><Link href={`/`}>मुख्य  पेज</Link></li>
             {data.map(a=>(  <li key={a.id}><Link href={`/category/${a.id}`}>{a.name}</Link></li>))}
            </ul>
        </div>
      </nav>
    </>
  )
}

export default Header
