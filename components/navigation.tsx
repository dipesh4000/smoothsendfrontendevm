"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, Wallet, Layers } from "lucide-react"
import { useWeb3 } from "@/contexts/web3-context"

const WalletIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2">
    <path d="M19 7H5C3.89543 7 3 7.89543 3 9V17C3 18.1046 3.89543 19 5 19H19C20.1046 19 21 18.1046 21 17V9C21 7.89543 20.1046 7 19 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 11V5C3 3.89543 3.89543 3 5 3H15L21 9V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="17.5" cy="13.5" r="1.5" fill="currentColor"/>
  </svg>
)

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()
  const { isConnected, isConnecting, userAddress, connectWallet, disconnectWallet } = useWeb3()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const handleConnectWallet = () => {
    if (isConnected) {
      disconnectWallet()
    } else {
      connectWallet()
    }
  }

  const navItems = [
    { label: "Transfer", href: "/transfer" },
    { label: "Ecosystem", href: "/ecosystem" },
    { label: "Docs", href: "/docs" }
  ]

  const isActive = (href: string) => pathname === href

  return (
    <nav
      className="relative z-50 bg-black/40 backdrop-blur-xl border-b border-white/5 sticky top-0"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 flex-shrink-0 hover:opacity-80 transition-opacity">
            <img 
              src="/white.svg" 
              alt="SmoothSend Logo" 
              className="h-10 w-auto"
            />
            <span className="text-xl font-display font-bold tracking-tight text-white">
              SmoothSend
            </span>
          </Link>

          {/* Desktop Navigation - Centered */}
          <div className="hidden md:flex items-center justify-center flex-1">
            <div className="flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
                    isActive(item.href)
                      ? "text-primary bg-primary/10"
                      : "text-white/70 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-3 flex-shrink-0">
            <Button
              onClick={handleConnectWallet}
              disabled={isConnecting}
              className="bg-primary hover:bg-primary/90 text-surface rounded-lg shadow-lg hover:shadow-primary/25 transition-all duration-200 hover:scale-105 active:scale-95 flex items-center gap-2 px-8 py-2.5 font-bold uppercase tracking-wider"
              aria-label={isConnected ? "Disconnect wallet" : "Connect wallet to start gasless transfers"}
            >
              {isConnecting ? (
                <>
                  <div className="w-4 h-4 border-2 border-surface border-t-transparent rounded-full animate-spin"></div>
                  Connecting...
                </>
              ) : isConnected ? (
                <>
                  <WalletIcon />
                  {userAddress ? `${userAddress.slice(0, 6)}...${userAddress.slice(-4)}` : 'Connected'}
                </>
              ) : (
                <>
                  <WalletIcon />
                  Connect
                </>
              )}
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              onClick={toggleMenu}
              className="md:hidden text-white hover:text-primary transition-colors p-2"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10 bg-surface/90 backdrop-blur-md rounded-b-lg px-4 mb-4 shadow-2xl">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg transition-all duration-200 font-medium block ${
                    isActive(item.href)
                      ? "text-primary bg-primary/10"
                      : "text-white/70 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              <Button
                onClick={() => {
                  handleConnectWallet()
                  setIsMenuOpen(false)
                }}
                disabled={isConnecting}
                className="bg-primary hover:bg-primary/90 text-surface rounded-lg shadow-lg hover:shadow-primary/25 transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 mt-4 w-full py-6 font-bold text-lg"
                aria-label={isConnected ? "Disconnect wallet" : "Connect wallet to start gasless transfers"}
              >
                {isConnecting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-surface border-t-transparent rounded-full animate-spin"></div>
                    Connecting...
                  </>
                ) : isConnected ? (
                  <>
                    <WalletIcon />
                    {userAddress ? `${userAddress.slice(0, 6)}...${userAddress.slice(-4)}` : 'Connected'}
                  </>
                ) : (
                  <>
                    <WalletIcon />
                    Connect Wallet
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
