import Link from 'next/link'
import Logo from './Logo'

function Navbar() {
  return (
    <header className="border-b border-gray-300">
      <nav className="flex justify-between py-3 items-center max-w-5xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Logo */}
        <Link href={'/'}>
          <Logo />
        </Link>

        {/* Signup & Login buttons */}
        <div className="space-x-5">
          <button className="px-4 py-1 rounded-sm bg-transparent border-primary-500 border-1 cursor-pointer transition-colors duration-300 hover:bg-primary-500/30">
            Sign up
          </button>
          <button className="px-4 py-1 rounded-sm bg-primary-500 text-white cursor-pointer transition-colors duration-300 hover:bg-primary-600">
            Login
          </button>
        </div>
      </nav>
    </header>
  )
}
export default Navbar
