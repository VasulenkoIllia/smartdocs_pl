import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { ParallaxBackground, FloatingElements, OwlMascot } from "@/components"
import { memo } from "react"

interface HeroProps {
  onContactClick: (service: string) => void
}

const Hero = memo(function Hero({ onContactClick }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  const buttonVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        delay: 1.0,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.3 }
    },
    tap: {
      scale: 0.95,
      transition: { duration: 0.2 }
    }
  }

  return (
    <section className="hero-section relative py-12 sm:py-16 md:py-20 lg:py-24
                       bg-gradient-to-b from-secondary/30 to-background overflow-hidden">
      {/* Parallax Background Elements */}
      <ParallaxBackground variant="subtle" />
      <FloatingElements density="low" theme="tech" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Responsive Layout: Stack vertically on mobile, horizontal on desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[600px]">

            {/* Content Section - Left side on desktop, top on mobile */}
            <motion.div
              className="order-2 lg:order-1 w-full text-center lg:text-left flex flex-col justify-center"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={itemVariants} className="flex justify-center lg:justify-start mb-4 sm:mb-6">
                <Badge variant="secondary" className="px-4 py-2">
                  Автоматизація документообігу
                </Badge>
              </motion.div>

              <motion.h1
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl
                          font-bold text-foreground mb-4 sm:mb-6
                          tracking-tight leading-tight"
                variants={itemVariants}
              >
                Розпізнавання документів
              </motion.h1>

              <motion.h2
                className="text-xl sm:text-2xl md:text-3xl lg:text-4xl
                          font-semibold text-primary mb-6 sm:mb-8
                          tracking-tight leading-tight"
                variants={itemVariants}
              >
                Автоматичне завантаження накладних у 1С та BAS
              </motion.h2>

              <motion.p
                className="text-base sm:text-lg md:text-xl text-muted-foreground
                          mb-8 sm:mb-10 leading-relaxed max-w-2xl"
                variants={itemVariants}
              >
                Розпізнавання прихідних документів і миттєве підвантаження в інформаційну базу без ручного вводу.
              </motion.p>

              <motion.div
                className="flex justify-center lg:justify-start"
                variants={buttonVariants}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                whileTap="tap"
              >
                <Button
                  size="lg"
                  className="text-base sm:text-lg px-8 sm:px-10 py-4 sm:py-5
                           w-full sm:w-auto max-w-sm
                           flex items-center justify-center
                           hover:scale-105 transition-all duration-300"
                  onClick={() => onContactClick('Спробувати безкоштовно')}
                >
                  Спробувати безкоштовно
                </Button>
              </motion.div>
            </motion.div>

            {/* Insight card із совою */}
            <motion.div
              className="order-1 lg:order-2 flex justify-center lg:justify-end items-center w-full"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            >
              <motion.div
                className="relative w-full max-w-md rounded-3xl border border-border/40 bg-card/70 backdrop-blur-md p-8 shadow-2xl"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
              >
                <div className="absolute -top-12 -left-12 h-32 w-32 rounded-full bg-primary/20 blur-3xl" />
                <div className="absolute -bottom-14 -right-14 h-40 w-40 rounded-full bg-accent/15 blur-3xl" />

                <div className="relative flex flex-col items-center gap-6">
                  <div className="w-full max-w-[220px] sm:max-w-[260px] lg:max-w-[280px]">
                    <OwlMascot size="2xl" animated showDocuments className="mx-auto drop-shadow-xl relative z-30" />
                  </div>

                  <div>
                    <p className="text-sm uppercase tracking-wide text-muted-foreground/80">
                      SmartDocs Insights
                    </p>
                    <p className="mt-2 text-3xl font-bold text-foreground">
                      80% часу бухгалтера <span className="text-primary">економиться</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { value: "16+", label: "років досвіду" },
                      { value: "200+", label: "проєктів автоматизації" },
                      { value: "40+", label: "експертів у команді" },
                      { value: "24/7", label: "підтримка клієнтів" }
                    ].map((stat) => (
                      <div key={stat.label} className="rounded-2xl bg-background/60 p-3 shadow-sm">
                        <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                        <p className="text-xs text-muted-foreground">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-dashed border-primary/30 bg-primary/5 p-4 text-sm text-muted-foreground text-center">
                    <p className="font-semibold text-foreground">Фокус на точності даних</p>
                    <p>Кожен документ проходить валідацію та підбір контрагентів без ручних дій.</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
})

export default Hero
