import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { smoothScrollToTop } from "@/lib/smoothScroll"
import { OwlMascot } from "@/components"

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)
  const [isScrolling, setIsScrolling] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [screenHeight, setScreenHeight] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      setIsVisible(scrollTop > 200)
    }

    const handleResize = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      setIsMobile(width <= 768)
      setScreenHeight(height)
    }

    // Initialize values
    handleResize()

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const scrollToTop = () => {
    setIsScrolling(true)
    smoothScrollToTop()
    setTimeout(() => {
      setIsScrolling(false)
    }, 800) // Зменшуємо timeout, оскільки нативний скрол швидший
  }

  // Calculate position
  const getBottomPosition = () => {
    if (typeof window === 'undefined') return '24px'
    
    const width = window.innerWidth
    const height = screenHeight || window.innerHeight
    
    if (width <= 768) {
      // Мобільні пристрої: 3/4 від висоти екрану
      return `${Math.max(height * 0.25, 80)}px` // Мінімум 80px знизу
    } else if (width <= 1024) {
      // Планшети: трохи вище
      return `${Math.max(height * 0.15, 60)}px`
    }
    
    return '24px' // Десктоп
  }

  const buttonVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: 20,
      transition: { duration: 0.3, ease: "easeInOut" }
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { 
        duration: 0.4, 
        ease: "easeOut",
        type: "spring",
        stiffness: 400
      }
    },
    hover: {
      scale: 1.1,
      y: -4,
      transition: { duration: 0.2, ease: "easeOut" }
    },
    tap: {
      scale: 0.95,
      transition: { duration: 0.1, ease: "easeInOut" }
    }
  }

  const arrowAnimation = isScrolling
    ? { y: [-4, -14, -4], opacity: 1 }
    : isHovered
    ? { y: [-2, -10, -2], opacity: 1 }
    : { y: [0, -8, 0], opacity: 1 }

  const arrowTransition = {
    duration: isScrolling ? 0.5 : 1.2,
    repeat: Infinity,
    ease: "easeInOut"
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          onClick={scrollToTop}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          variants={buttonVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          whileHover="hover"
          whileTap="tap"
          className="scroll-to-top fixed right-6 z-40 p-3 rounded-full 
                     backdrop-blur-sm border border-border/30
                     shadow-lg hover:shadow-xl transition-shadow duration-300
                     focus:outline-none focus:ring-2 focus:ring-primary/50"
          style={{
            bottom: getBottomPosition(),
            background: "transparent"
          }}
          aria-label="Scroll to top"
          disabled={isScrolling}
        >
          <div className="relative flex items-center justify-center">
            <motion.div
              className="relative flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 shadow-inner"
              animate={
                isScrolling
                  ? {
                      scale: [1, 1.15, 1],
                      transition: {
                        duration: 0.8,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }
                    }
                  : isHovered
                  ? {
                      scale: [1, 1.05, 1],
                      transition: { duration: 0.6, ease: "easeOut" }
                    }
                  : {}
              }
            >
              <OwlMascot size="xs" animated />
              <motion.svg
                className="pointer-events-none absolute -top-1 h-5 w-5 text-primary"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ opacity: 0, y: 6 }}
                animate={arrowAnimation}
                transition={arrowTransition}
                aria-hidden="true"
              >
                <path d="M12 5l-6 6h4v6h4v-6h4l-6-6z" fill="currentColor" stroke="none" />
              </motion.svg>
            </motion.div>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
