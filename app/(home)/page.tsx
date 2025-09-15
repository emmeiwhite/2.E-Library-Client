import BookList from '@/components/BookList'
import Hero from '@/app/(home)/components/Hero'

export default function Home() {
  return (
    <section className="flex-1">
      <div className="py-5 max-w-5xl mx-auto px-4 sm:px-6 md:px-8 flex-1">
        {/*1. Hero Banner */}
        <Hero />

        {/* 2. BookList */}
        <BookList />
      </div>
    </section>
  )
}
