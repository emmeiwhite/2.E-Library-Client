function Navbar() {
  return (
    <header className="border-b border-gray-300">
      <nav className="flex justify-between py-3 items-center max-w-5xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Logo */}
        <div className="flex gap-3 items-center">
          <span className="h-7 w-7 rounded-full bg-amber-700"></span>
          <p>Coder&apos;s Books</p>
        </div>

        {/* Signup & Login buttons */}
        <div className="space-x-5">
          <button className="px-4 py-1 rounded-sm bg-transparent border-amber-700 border-1">
            Sign up
          </button>
          <button className="px-4 py-1 rounded-sm bg-amber-700 text-white">Login</button>
        </div>
      </nav>
    </header>
  )
}
export default Navbar
