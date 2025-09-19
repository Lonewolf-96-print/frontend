
import { Header } from "./Header.jsx"
import { LeftSidebar } from "./LeftSidebar.jsx"
import { RightSidebar } from "./RightSidebar.jsx"



export function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="flex">
        <LeftSidebar />
        <main className="flex-1">{children}</main>
        <RightSidebar />
      </div>
    </div>
  )
}
