"use client"

import { useState } from "react"
import { Search, Home, Users, PlaySquare, ShoppingBag, Bell, MessageCircle, Menu } from "lucide-react"
import {Link} from "react-router";
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
// import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar"
import { useApp } from "../hooks/useCurrentUser";
// import logo from "../../m-logo.jpg";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
const {navigate} = useApp();
  return (
    
    <header className=" shadow-sm sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 py-2 max-w-screen-2xl mx-auto">
        {/* Left section */}
        <div className="flex items-center">
           <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
          {/* <Link to="/" className="mr-2">
           {/* <img className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center "src={logo} alt="logo"/>  */}
            {/* <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl font-bold">S</span>
            </div> */}
          
          </div>
          <div className="relative hidden sm:block">
            <Search className="h-5 w-5 text-gray-500 absolute left-3 top-2.5" />
            <Input
              type="text"
              placeholder="Search Synz"
              className="w-60 pl-10 py-2 rounded-full bg-gray-100 border-none"
            />
          </div>
          <Button variant="ghost" size="icon" className="sm:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu className="h-6 w-6" />
          </Button>
        </div>

        {/* Middle section - Navigation */}
        <nav className="hidden md:flex flex-1 justify-center">
          <Button variant="ghost" size="lg" className="mx-1 rounded-md h-14 w-28 hover:bg-gray-100">
            <Home className="h-6 w-6" />
          </Button>
          <Button variant="ghost" size="lg" className="mx-1 rounded-md h-14 w-28 hover:bg-gray-100">
            <Users className="h-6 w-6" />
          </Button>
          <Button variant="ghost" size="lg" className="mx-1 rounded-md h-14 w-28 hover:bg-gray-100">
            <PlaySquare className="h-6 w-6" />
          </Button>
          <Button variant="ghost" size="lg" className="mx-1 rounded-md h-14 w-28 hover:bg-gray-100">
            <ShoppingBag className="h-6 w-6" />
          </Button>
        </nav>

        {/* Right section */}
        <div className="flex items-center">
          <Button variant="ghost" size="icon" className="rounded-full bg-gray-200 mr-2">
            <MessageCircle className="h-5 w-5" />
          </Button>
          <Button onClick={()=>navigate("/")}>Logout</Button>
          <Button variant="ghost" size="icon" className="rounded-full bg-gray-200 mr-2">
            <Bell className="h-5 w-5" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Avatar>
                  <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
                  <AvatarFallback>NP</AvatarFallback>
                </Avatar>
                
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Help</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t p-2">
          <Button variant="ghost" className="w-full justify-start mb-1">
            <Home className="h-5 w-5 mr-2" />
            <span>Home</span>
          </Button>
          <Button variant="ghost" className="w-full justify-start mb-1">
            <Users className="h-5 w-5 mr-2" />
            <span>Friends</span>
          </Button>
          <Button variant="ghost" className="w-full justify-start mb-1">
            <PlaySquare className="h-5 w-5 mr-2" />
            <span>Watch</span>
          </Button>
          <Button variant="ghost" className="w-full justify-start mb-1">
            <ShoppingBag className="h-5 w-5 mr-2" />
            <span>Marketplace</span>
          </Button>
        </div>
      )}
    </header>
  )
}

