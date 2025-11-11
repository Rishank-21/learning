'use client'
import { useParams } from 'next/navigation'
import React from 'react'
import paris from "@/assets/paris.jpg"
import newyork from "@/assets/newYork.jpg"
import tokyo from "@/assets/tokyo.jpeg"
import sydney from "@/assets/sydeny.jpg"
import cairo from "@/assets/cairo.jpeg"
import Image from 'next/image'
const Page =  ({params}) => {
    const {city} = useParams()
  return (
    <div className='text-white mt-[100px] w-[50%]'>
      welcome to {city} page
      {
        city === "paris" && <Image src={paris} width={400} height={400} alt='paris'/>
      }

       {
        city === "tokyo" && <Image src={tokyo} width={400} height={400} alt='tokyo'/>
      }

       {
        city === "sydney" && <Image src={sydney} width={400} height={400} alt='sydney'/>
      }

       {
        city === "cairo" && <Image src={cairo} width={400} height={400} alt='cairo'/>
      }

       {
        city === "newyork" && <Image src={newyork} width={400} height={400} alt='newyork'/>
      }

    </div>
  )
}

export default Page
