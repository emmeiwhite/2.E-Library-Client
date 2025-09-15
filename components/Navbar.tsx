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
