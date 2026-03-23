import { useState } from "react"
import { Menu } from "lucide-react"
import Button from "../UI/Button"

const navLinks = ["Home", "Service", "Feature", "Product", "Testimonial", "FAQ"]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="flex flex-wrap items-center justify-between px-6 md:px-12 py-4 bg-white">

      {/* Logo */}
      <div className="flex items-center gap-2">
        <span className="text-green-600 text-2xl">▲</span>
        <h1 className="text-xl font-semibold text-gray-800">Nexcent</h1>
      </div>

      {/* Desktop links */}
      <ul className="hidden md:flex gap-8 text-gray-600">
        {navLinks.map((link) => (
          <li key={link} className="hover:text-green-600 cursor-pointer">
            {link}
          </li>
        ))}
      </ul>

      {/* Desktop auth buttons */}
      <div className="hidden md:flex items-center gap-4">
        <button className="text-green-600 font-medium">Login</button>
        <Button>Sign up</Button>
      </div>

      {/* Hamburger */}
      <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
        <Menu className="w-6 h-6 text-gray-700" />
      </button>

      {/* Mobile dropdown */}
      {isOpen && (
        <ul className="md:hidden w-full flex flex-col gap-4 px-6 pb-4 text-gray-600">
          {navLinks.map((link) => (
            <li key={link} className="hover:text-green-600 cursor-pointer">
              {link}
            </li>
          ))}
        </ul>
      )}

    </nav>
  )
}

export default Navbar 