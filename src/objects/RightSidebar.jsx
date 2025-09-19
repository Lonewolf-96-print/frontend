import { Button } from "../components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar"
import { ScrollArea } from "../components/ui/scroll-area"
import { Search, Plus, VideoIcon } from "lucide-react"



const contacts = [
  { id: "1", name: "Jane Smith", avatar: "/placeholder.svg?height=40&width=40", status: "online" },
  { id: "2", name: "Mike Johnson", avatar: "/placeholder.svg?height=40&width=40", status: "offline" },
  { id: "3", name: "Sarah Williams", avatar: "/placeholder.svg?height=40&width=40", status: "online" },
  { id: "4", name: "David Brown", avatar: "/placeholder.svg?height=40&width=40", status: "online" },
  { id: "5", name: "Emily Davis", avatar: "/placeholder.svg?height=40&width=40", status: "offline" },
  { id: "6", name: "Alex Wilson", avatar: "/placeholder.svg?height=40&width=40", status: "online" },
  { id: "7", name: "Olivia Taylor", avatar: "/placeholder.svg?height=40&width=40", status: "online" },
  { id: "8", name: "Daniel Martinez", avatar: "/placeholder.svg?height=40&width=40", status: "offline" },
  { id: "9", name: "Sophia Anderson", avatar: "/placeholder.svg?height=40&width=40", status: "online" },
  { id: "10", name: "James Thomas", avatar: "/placeholder.svg?height=40&width=40", status: "online" },
]

export function RightSidebar() {
  return (
    <aside className=" bg-white hidden lg:block">
      <ScrollArea className="h-[calc(100vh-64px)] px-4 py-4">
        {/* Sponsored section */}
        <div className="mb-6">
          <h3 className="text-gray-500 font-medium mb-3">Sponsored</h3>
          <div className="rounded-lg overflow-hidden mb-3">
            <img
              src="/placeholder.svg?height=150&width=250"
              alt="Sponsored content"
              className="w-full h-32 object-cover"
            />
            <div className="p-2">
              <h4 className="font-medium">Amazing Product</h4>
              <p className="text-xs text-gray-500">example.com</p>
            </div>
          </div>
          <div className="rounded-lg overflow-hidden">
            <img
              src="/placeholder.svg?height=150&width=250"
              alt="Sponsored content"
              className="w-full h-32 object-cover"
            />
            <div className="p-2">
              <h4 className="font-medium">Special Offer</h4>
              <p className="text-xs text-gray-500">specialoffer.com</p>
            </div>
          </div>
        </div>

        {/* Birthdays section */}
        <div className="mb-6 pb-4 border-b">
          <h3 className="text-gray-500 font-medium mb-3">Birthdays</h3>
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-2">
              <span className="text-blue-500 text-xl">🎂</span>
            </div>
            <p className="text-sm">
              <span className="font-medium">Mike Johnson</span> and <span className="font-medium">2 others</span> have
              birthdays today.
            </p>
          </div>
        </div>

        {/* Contacts section */}
        <div className=" h-full bg-gradient-to-r from-[#d1d5db] via-[#6b7280] to-[#374151]">
          <div className=" bg-gradient-to-r from-[#d1d5db] via-[#6b7280] to-[#374151] flex items-center justify-between mb-3">
            <h3 className="text-gray-500 font-medium">Contacts</h3>
            <div className="flex space-x-1">
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                <VideoIcon className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                <Search className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {contacts.map((contact) => (
            <Button key={contact.id} variant="ghost" className="w-full justify-start mb-1 hover:bg-gray-100">
              <div className="relative">
                <Avatar className="h-8 w-8 mr-3">
                  <AvatarImage src={contact.avatar || "/placeholder.svg"} alt={contact.name} />
                  <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span
                  className={`absolute bottom-0 right-2 w-3 h-3 rounded-full border-2 border-white ${
                    contact.status === "online" ? "bg-green-500" : "bg-gray-300"
                  }`}
                ></span>
              </div>
              <span>{contact.name}</span>
            </Button>
          ))}
        </div>
      </ScrollArea>
    </aside>
  )
}
