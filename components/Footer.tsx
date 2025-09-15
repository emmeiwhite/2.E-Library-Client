function Footer() {
  return (
    <footer className="border-t border-gray-300">
      <div className="flex justify-between py-3 items-center max-w-5xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Logo */}
        <div className="flex gap-3 items-center">
          <span className="h-7 w-7 rounded-full bg-amber-700"></span>
          <p>Coder&apos;s Books</p>
        </div>

        {/* Copyright */}
        <div className="space-x-5">
          <p>
            &copy; {new Date().getFullYear()}{' '}
            <span className="text-amber-700">Imran Rafiq Rather</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
export default Footer
