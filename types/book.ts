export type Author = {
  name: string
  email: string
}

export type Book = {
  _id: string
  title: string
  author: Author
  genre: string
  coverImage: string
  file: string
}

// Relationship:One User → Many Books
