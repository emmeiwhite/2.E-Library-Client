import BookList from '@/app/(home)/components/BookList'
import Hero from '@/app/(home)/components/Hero'

export default async function Home() {
  const response = await fetch(`${process.env.BACKEND_URL}/books`)

  if (!response.ok) {
    throw new Error('An Error occured while fetching books')
  }
  const { books } = await response.json()

  console.log(books)
  return (
    <section className="flex-1">
      <div className="py-5 max-w-5xl mx-auto px-4 sm:px-6 md:px-8 flex-1">
        {/*1. Hero Banner */}
        <Hero />

        {/* 2. BookList */}
        <BookList books={books} />
      </div>
    </section>
  )
}
