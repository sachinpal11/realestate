"use client"
import * as React from "react"
import Link from "next/link"
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Container } from "@/components/ui/Container"

const NAV_LINKS = [
  { name: "Home", href: "" },
  { name: "Properties", href: "#properties" },
  { name: "About", href: "#about" }
]

export function Navbar() {
  const { scrollY } = useScroll()
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [active, setActive] = React.useState("Home")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50)
  })

  // Lock body scroll when mobile menu is open
  React.useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isMobileMenuOpen])

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-[100] transition-colors duration-300 ${isScrolled ? " text-white py-4" : "bg-transparent py-4"
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Container className="flex items-center justify-between">
        <Link href="/" className={`text-xl font-bold ${isScrolled ? "text-primary-900" : "text-white"}`}>
          Lumina Estates
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex bg-white/20 backdrop-blur-md px-3 py-1 h-15 rounded-full items-center gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.name

            return (
              <div
                key={link.name}
                className="relative flex items-center"
                onMouseEnter={() => setActive(link.name)}
              >
                {/* Moving Black Pill */}
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-black rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}

                {/* Link */}
                <Link
                  href={link.href}
                  className={`relative z-10 px-5 py-2 text-sm transition-colors ${isActive
                    ? "text-white"
                    : isScrolled
                      ? "text-gray-900"
                      : "text-white"
                    }`}
                >
                  {link.name}
                </Link>
              </div>
            )
          })}
        </nav>

        <div className="hidden md:block">
          <Button variant={isScrolled ? "primary" : "secondary"}>
            Contact
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden relative z-[110] ${isScrolled || isMobileMenuOpen ? "text-primary-900" : "text-white"}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[90] md:hidden"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-white shadow-2xl z-[105] flex flex-col pt-24 px-8 gap-8 md:hidden"
            >
              <div className="flex flex-col gap-6">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-gray-900 text-2xl font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
              <div className="mt-auto pb-8">
                <Button variant="primary" className="w-full py-6 text-lg">Sign Up</Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
