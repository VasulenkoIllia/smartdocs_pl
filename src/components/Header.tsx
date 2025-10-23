import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"

interface HeaderProps {
  onContactClick: (service: string) => void
  onNavigateContacts?: () => void
  onNavigateHome?: () => void
}

export default function Header({ onContactClick, onNavigateContacts, onNavigateHome }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const logoVariants = {
    hover: {
      scale: 1.05,
      transition: { duration: 0.2 }
    }
  }

  const menuItemVariants = {
    hover: {
      scale: 1.05,
      transition: { duration: 0.3, ease: "easeInOut" }
    },
    tap: {
      scale: 0.98,
      transition: { duration: 0.1 }
    }
  }

  const buttonVariants = {
    hover: {
      scale: 1.05,
      transition: { duration: 0.2 }
    },
    tap: {
      scale: 0.95,
      transition: { duration: 0.1 }
    }
  }

  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <motion.header 
      className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      variants={headerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <motion.div
            className="flex items-center space-x-2"
            variants={logoVariants}
            whileHover="hover"
            onClick={onNavigateHome}
            style={{ cursor: onNavigateHome ? 'pointer' : 'default' }}
          >
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">SD</span>
              </div>
              <span className="font-bold text-xl">SmartDocs</span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <motion.button
              variants={menuItemVariants}
              whileHover="hover"
              whileTap="tap"
              onClick={() => scrollToSection('features')}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Можливості
            </motion.button>
            <motion.button
              variants={menuItemVariants}
              whileHover="hover"
              whileTap="tap"
              onClick={() => scrollToSection('pricing')}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Тарифи
            </motion.button>
            <motion.button
              variants={menuItemVariants}
              whileHover="hover"
              whileTap="tap"
              onClick={() => scrollToSection('faq')}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              FAQ
            </motion.button>
            {onNavigateContacts && (
              <motion.button
                variants={menuItemVariants}
                whileHover="hover"
                whileTap="tap"
                onClick={onNavigateContacts}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Контакти
              </motion.button>
            )}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <motion.div
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <Button
                onClick={() => onContactClick('Отримати демо')}
                size="sm"
                className="bg-primary hover:bg-primary/90"
              >
                Отримати демо
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 space-y-4">
                <Separator />
                <div className="flex flex-col space-y-3">
                  <button
                    onClick={() => scrollToSection('features')}
                    className="text-left text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                  >
                    Можливості
                  </button>
                  <button
                    onClick={() => scrollToSection('pricing')}
                    className="text-left text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                  >
                    Тарифи
                  </button>
                  <button
                    onClick={() => scrollToSection('faq')}
                    className="text-left text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                  >
                    FAQ
                  </button>
                  {onNavigateContacts && (
                    <button
                      onClick={() => {
                        onNavigateContacts()
                        setIsMobileMenuOpen(false)
                      }}
                      className="text-left text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                    >
                      Контакти
                    </button>
                  )}
                </div>
                <Separator />
                <Button
                  onClick={() => {
                    onContactClick('Отримати демо')
                    setIsMobileMenuOpen(false)
                  }}
                  className="w-full"
                >
                  Отримати демо
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}