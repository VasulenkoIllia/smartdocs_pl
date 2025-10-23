import { useState, lazy, Suspense } from "react"
import {
  Header,
  Hero,
  ProductDescription,
  Features,
  Pricing,
  SocialProof,
  FAQ,
  CTA,
  Footer,
  ContactModal,
  PrivacyPolicy
} from "@/components"
import { Toaster } from "sonner"
import { useSmoothScroll } from "@/hooks/useSmoothScroll"

// Optimized lazy loading with better splitting
const ScrollToTop = lazy(() => import("@/components/ScrollToTop"))
const ContactPage = lazy(() => import("@/components/ContactPage"))
const CookieConsent = lazy(() => import("@/components/CookieConsent"))

type CurrentView = "home" | "contacts" | "privacy"

function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  const [contactService, setContactService] = useState("")
  const [currentView, setCurrentView] = useState<CurrentView>("home")

  // Optimized smooth scrolling with consistent duration for better UX
  useSmoothScroll({ offset: 80 })

  const openContactModal = (service: string = "") => {
    setContactService(service || "Контакт")
    setIsContactModalOpen(true)
  }

  const closeContactModal = () => {
    setIsContactModalOpen(false)
    setContactService("")
  }

  const navigateToContacts = () => {
    setCurrentView("contacts")
  }

  const navigateToPrivacy = () => {
    setCurrentView("privacy")
  }

  const navigateToHome = () => {
    setCurrentView("home")
  }

  const handleModalChange = (open: boolean) => {
    if (open) {
      setIsContactModalOpen(true)
    } else {
      closeContactModal()
    }
  }

  if (currentView === "contacts") {
    return (
      <div className="min-h-screen bg-background">
        <Header onContactClick={openContactModal} onNavigateHome={navigateToHome} />
        <Suspense fallback={<div className="flex justify-center items-center h-64">Завантаження...</div>}>
          <ContactPage onNavigateHome={navigateToHome} />
        </Suspense>
        <Footer
          onHomeClick={navigateToHome}
          onPrivacyClick={navigateToPrivacy}
        />
        <ContactModal
          open={isContactModalOpen}
          onOpenChange={handleModalChange}
          defaultService={contactService}
          onPrivacyClick={navigateToPrivacy}
        />
        <Toaster position="top-right" richColors closeButton />
      </div>
    )
  }

  if (currentView === "privacy") {
    return (
      <div className="min-h-screen bg-background">
        <Header onContactClick={openContactModal} onNavigateHome={navigateToHome} />
        <PrivacyPolicy onBackClick={navigateToHome} />
        <Footer
          onHomeClick={navigateToHome}
          onContactsClick={navigateToContacts}
        />
        <ContactModal
          open={isContactModalOpen}
          onOpenChange={handleModalChange}
          defaultService={contactService}
          onPrivacyClick={navigateToPrivacy}
        />
        <Toaster position="top-right" richColors closeButton />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header
        onContactClick={openContactModal}
        onNavigateContacts={navigateToContacts}
      />

      <main>
        {/* Hero Section */}
        <Hero onContactClick={openContactModal} />

        {/* Product Description */}
        <ProductDescription />

        {/* Features Section */}
        <Features onContactClick={openContactModal} />

        {/* Pricing Section */}
        <Pricing onContactClick={openContactModal} />

        {/* Social Proof */}
        <SocialProof />

        {/* FAQ Section */}
        <FAQ />

        {/* CTA Section */}
        <CTA onContactClick={openContactModal} />
      </main>

      <Footer
        onContactsClick={navigateToContacts}
        onPrivacyClick={navigateToPrivacy}
      />

      <ContactModal
        open={isContactModalOpen}
        onOpenChange={handleModalChange}
        defaultService={contactService}
        onPrivacyClick={navigateToPrivacy}
      />

      <Suspense fallback={null}>
        <ScrollToTop />
      </Suspense>

      <Suspense fallback={null}>
        <CookieConsent />
      </Suspense>

      <Toaster position="top-right" richColors closeButton />
    </div>
  )
}

export default App
