import { BookOpenText } from 'lucide-react'
function Logo() {
  return (
    <div className="flex gap-2 items-center ">
      <div className="flex gap-3 justify-center items-center bg-primary-500 rounded-full h-10 w-10">
        <BookOpenText className="h-7 w-7 rounded-4xl bg-amber-50" />
      </div>

      <p className="text-primary-500 font-extrabold text-xl"> Book Library</p>
    </div>
  )
}
export default Logo
