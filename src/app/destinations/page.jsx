
'use client'
import { useRouter } from 'next/navigation';
import React from 'react'

const Page = () => {
  const destinations = ["Paris", "NewYork", "Tokyo", "Sydney", "Cairo"];
  const router = useRouter();
  return (
    <div className="flex justify-center items-center text-white  h-full flex-col gap-6">
      <div className='font-bold text-2xl'>
        Choose your favorite destination!
      </div>
      <div className="flex flex-col items-center cursor-pointer">
        {destinations.map((destination) => (
          <div key={destination} className="p-4 border-b border-gray-700 hover:bg-gray-800 w-full text-center" onClick={() => router.push(`/destinations/${destination.toLowerCase()}`)}>
            {destination}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Page 