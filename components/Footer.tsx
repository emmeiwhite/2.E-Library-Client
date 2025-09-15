import Link from 'next/link'
import Logo from './Logo'

function Footer() {
  return (
    <footer className="border-t border-gray-300">
      <div className="flex justify-between py-3 items-center max-w-5xl mx-auto px-4 sm:px-6 md:px-8">
        <Link href={'/'}>
          <Logo />
        </Link>

        {/* Copyright */}
        <div className="space-x-5">
          <p>
            <span>&copy; {new Date().getFullYear()} </span>
            <span className="text-primary-500">Imran Rafiq Rather</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
export default Footer
