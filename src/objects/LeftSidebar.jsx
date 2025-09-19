import { User, Users, Bookmark, Calendar, Clock, ShoppingBag, Flag, UserPlus, Gamepad2, Heart } from "lucide-react"
import { Button } from "../components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar"
import { ScrollArea } from "../components/ui/scroll-area"

export function LeftSidebar() {
  const shortcuts = [
    { icon: User, label: "Friends" },
    { icon: Users, label: "Groups" },
    { icon: ShoppingBag, label: "Marketplace" },
    { icon: Clock, label: "Memories" },
    { icon: Bookmark, label: "Saved" },
    { icon: Flag, label: "Pages" },
    { icon: Calendar, label: "Events" },
    { icon: UserPlus, label: "Find Friends" },
    { icon: Gamepad2, label: "Gaming" },
    { icon: Heart, label: "Fundraisers" },
  ]

  return (
    <div>
    <aside className=" h-full w-[300px] hidden md:block ">
      <ScrollArea className="h-[calc(100vh-64px)] px-4 py-4 ">
        <Button variant="ghost" className="w-full justify-start mb-2 hover:bg-gray-100">
          <Avatar className="h-10 w-8 mr-2">
            <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
            <AvatarFallback>CEO</AvatarFallback>
          </Avatar>
          <span className="font-medium">Naitik Prateek</span>
        </Button>
       
        {shortcuts.map((item, index) => (
          <Button key={index} variant="ghost" className="w-full justify-start mb-2 hover:bg-gray-300">
            <item.icon className="h-5 w-5 mr-3 text-red-500" />
            <span>{item.label}</span>
          </Button>
        ))}

        <div className="mt-4 pt-4 border-t">
          <h3 className="text-gray-500 font-medium mb-2 px-2">Your Shortcuts</h3>
          <Button variant="ghost" className="w-full justify-start mb-2 hover:bg-gray-300">
            <div className="w-8 h-8 rounded bg-gray-200 mr-3 flex items-center justify-center">
              <Users className="h-4 w-4 text-red-500" />
            </div>
            <span>React Developers</span>
          </Button>
          <Button variant="ghost" className="w-full justify-start mb-2 hover:bg-gray-300">
            <div className="w-8 h-8 rounded bg-gray-200 mr-3 flex items-center justify-center">
              <Gamepad2 className="h-4 w-4 text-green-500" />
            </div>
            <span>Gaming Community</span>
          </Button>
          <Button variant="ghost" className="w-full justify-start mb-2 hover:bg-gray-300">
            <div className="w-8 h-8 rounded bg-gray-200 mr-3 flex items-center justify-center">
              <Heart className="h-4 w-4 text-red-500" />
            </div>
            <span>Charity Events</span>
          </Button>
        </div>

        <div className="mt-4 text-xs text-gray-500">
          <p className="mb-2">Privacy · Terms · Advertising · Ad Choices · Cookies · More · Meta © 2023</p>
        </div>
      </ScrollArea>
    </aside>
  </div>
  )
}
