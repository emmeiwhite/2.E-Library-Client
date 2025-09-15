import Image from 'next/image'
function Hero() {
  return (
    <div className="min-h-[200px] mb-6 rounded-md border  py-6 border-primary-500 bg-gradient-to-br from-primary-600 to-primary-500/60  px-8 grid grid-cols-1 md:grid-cols-4 items-center justify-between gap-5">
      {/* Left Side - Text */}
      <div className="md:col-span-3 text-white">
        <h1 className="text-2xl sm:text-4xl font-bold leading-tight">
          Discover, Read, and Share Your Favorite Books 📚
        </h1>
      </div>

      {/* Right Side - Image */}
      <div className="col-span-1 justify-self-center">
        <Image
          src="/Imran_Book_1.png" // put your image inside public folder
          alt="Books illustration"
          height={170}
          width={90}
          className="max-h-[170px] object-contain rounded-sm ring-5 ring-primary-500"
        />
      </div>
    </div>
  )
}

export default Hero
