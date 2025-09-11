import Image from "next/image";

export default function HomePage () {
 return (
  <main className ="bg-gray-50">
    <div className="bg-[url(/bg2.jpg)] h-[40vh] bg-contain bg-no-repeat md:bg-[url(/bg2.jpg)] md:h-[60vh] md:bg-contain md:bg-no-repeat lg:bg-[url(/bg2.jpg)] lg:h-[100vh] lg:bg-cover lg:bg-no-repeat">
    <p className="text-4xl text-center font-bold text-black">This is my background Image</p>
    </div>
    <h1 className="text-4xl font-bold text-center mt-5">MY PRODUCTS</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 ml-5 mb-5 lg:grid lg:grid-cols-4 mt-5">
      <div className="w-[300px] h-[300px] rounded shadow-md">
        <Image
        width={300} 
        height={200}
        src="/rent1.jpg"
      alt="product-image"/>
      <p className="text-sm text-gray-500"> 5 Bedroom Duplex</p>
      <p>2.5 Billon</p>
      </div>
      <div className="w-[300px] h-[300px] rounded shadow-md">
        <Image
        width={300} 
        height={200}
        src="/rent2.jpg"
      alt="product-image"/>
      <p className="text-sm text-gray-500"> 5 Bedroom Duplex at Guzape</p>
      <p>2.5 Billon</p>
      </div>
      <div className="w-[300px] h-[300px] rounded shadow-md">
        <Image
        width={300} 
        height={200}
        src="/rent3.jpg"
      alt="product-image"/>
      <p className="text-sm text-gray-500"> 5 Bedroom Duplex at Guzape</p>
      <p>2.5 Billon</p>
      </div>
      <div className="w-[300px] h-[300px] rounded shadow-md">
        <Image
        width={300} 
        height={200}
        src="/rent4.jpg"
      alt="product-image"/>
      <p className="text-sm text-gray-500"> 5 Bedroom Duplex at Guzape</p>
      <p>2.5 Billon</p>
      </div>
      <div className="w-[300px] h-[300px] rounded shadow-md">
        <Image
        width={300} 
        height={200}
        src="/rent1.jpg"
      alt="product-image"/>
      <p className="text-sm text-gray-500"> 5 Bedroom Duplex at Guzape</p>
      <p>2.5 Billon</p>
      </div>
      <div className="w-[300px] h-[300px] rounded shadow-md">
        <Image
        width={300} 
        height={200}
        src="/rent2.jpg"
      alt="product-image"/>
      <p className="text-sm text-gray-500"> 5 Bedroom Duplex</p>
      <p>2.5 Billon</p>
      </div>
      
      <div className="w-[300px] h-[300px] rounded shadow-md">
        <Image
        width={300} 
        height={200}
        src="/rent3.jpg"
      alt="product-image"/>
      <p className="text-sm text-gray-500"> 5 Bedroom Duplex</p>
      <p>2.5 Billon</p>
      </div>
      
      <div className="w-[300px] h-[300px] rounded shadow-md">
        <Image
        width={300} 
        height={200}
        src="/rent4.jpg"
      alt="product-image"/>
      <p className="text-sm text-gray-500"> 5 Bedroom Duplex</p>
      <p>2.5 Billon</p>
      </div>
    </div>
  <button className="ml-10">click me</button>
  </main>

 )
}