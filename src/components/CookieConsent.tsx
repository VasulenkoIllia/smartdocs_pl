import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { motion, AnimatePresence } from "framer-motion"
import { X, Cookie, Shield, CheckCircle } from "@phosphor-icons/react"
import { useLocalStorage } from "@/hooks/useLocalStorage"
import { useTranslation } from "@/hooks/useTranslation"

interface CookieConsentProps {
  onAccept?: () => void
  onDecline?: () => void
  onLearnMore?: () => void
}

export default function CookieConsent({ onAccept, onDecline, onLearnMore }: CookieConsentProps) {
  const { t } = useTranslation()
  const [cookieConsent, setCookieConsent] = useLocalStorage<string | null>("cookie-consent", null)
  const [isVisible, setIsVisible] = useState(false)
  const [isAccepted, setIsAccepted] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined" || cookieConsent) {
      return
    }

    const timer = window.setTimeout(() => setIsVisible(true), 1200)
    return () => window.clearTimeout(timer)
  }, [cookieConsent])

  const handleAccept = () => {
    setCookieConsent("accepted")
    setIsAccepted(true)
    onAccept?.()
    setTimeout(() => setIsVisible(false), 1200)
  }

  const handleDecline = () => {
    setCookieConsent("declined")
    setIsVisible(false)
    onDecline?.()
  }

  const handleLearnMore = () => onLearnMore?.()

  if (!isVisible) return null

  const bannerVariants = {
    hidden: {
      opacity: 0,
      y: 96
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    },
    exit: {
      opacity: 0,
      y: 96,
      transition: { duration: 0.3, ease: "easeIn" }
    }
  }

  const successVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: "spring", stiffness: 240, damping: 18 }
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed bottom-0 left-0 right-0 z-[60] p-4"
        variants={bannerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        <Card className="max-w-4xl mx-auto border-border/80 bg-card/95 backdrop-blur-sm shadow-2xl">
          <CardContent className="p-4 md:p-6">
            {isAccepted ? (
              <motion.div
                className="flex items-center justify-center space-x-3 py-4"
                variants={successVariants}
                initial="hidden"
                animate="visible"
              >
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle size={20} className="text-green-600" />
                </div>
                <p className="text-foreground font-medium">
                  {t("cookies.success")}
                </p>
              </motion.div>
            ) : (
              <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-4 lg:space-y-0 lg:space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <Cookie size={20} className="text-accent md:w-6 md:h-6" />
                  </div>
                </div>

                <div className="flex-1 space-y-2 md:space-y-3">
                  <div className="flex items-center space-x-2">
                    <Shield size={18} className="text-primary md:w-5 md:h-5" />
                    <h3 className="text-base md:text-lg font-bold text-foreground">
                      {t("cookies.title")}
                    </h3>
                  </div>

                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {t("cookies.message")},{" "}
                    <button
                      onClick={handleLearnMore}
                      className="text-accent hover:underline cursor-pointer font-medium"
                    >
                      {t("contact.privacy.link")}
                    </button>
                    .
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 w-full lg:w-auto">
                  <Button onClick={handleAccept} className="whitespace-nowrap text-sm" size="sm">
                    {t("cookies.accept")}
                  </Button>

                  <Button
                    onClick={handleLearnMore}
                    variant="outline"
                    className="whitespace-nowrap text-sm"
                    size="sm"
                  >
                    {t("cookies.learn")}
                  </Button>

                  <Button
                    onClick={handleDecline}
                    variant="ghost"
                    size="sm"
                    className="p-2 w-8 h-8 sm:w-auto sm:h-auto"
                  >
                    <X size={14} className="sm:mr-2" />
                    <span className="hidden sm:inline text-sm">{t("cookies.decline")}</span>
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  )
}
