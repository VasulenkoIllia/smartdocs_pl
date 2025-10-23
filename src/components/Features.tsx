import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  FileText,
  Scan,
  Database,
  Zap,
  Shield,
  Clock
} from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "@/hooks/useInView"
import { ParallaxBackground, FloatingElements, OwlMascot } from "@/components"
import { memo } from "react"

interface FeaturesProps {
  onContactClick: (service: string) => void
}

const Features = memo(function Features({ onContactClick }: FeaturesProps) {
  const [ref, isInView] = useInView({ threshold: 0.1 })

  const features = [
    {
      icon: <Scan size={28} />,
      title: "OCR розпізнавання",
      description: "Автоматичне розпізнавання тексту з PDF та сканованих документів з високою точністю"
    },
    {
      icon: <Database size={28} />,
      title: "Інтеграція з 1С та BAS",
      description: "Безпосереднє завантаження документів у вашу інформаційну базу без додаткових налаштувань"
    },
    {
      icon: <Zap size={28} />,
      title: "Автоматичний підбір даних",
      description: "Система автоматично знаходить контрагентів, номенклатуру та ставки ПДВ у вашій базі"
    },
    {
      icon: <Shield size={28} />,
      title: "Перевірка даних",
      description: "Валідація документів та мінімізація помилок при внесенні первинних документів"
    },
    {
      icon: <FileText size={28} />,
      title: "Підтримка форматів",
      description: "Працює з накладними, актами, рахунками-фактурами та іншими бухгалтерськими документами"
    },
    {
      icon: <Clock size={28} />,
      title: "Економія часу",
      description: "До 80% економії часу бухгалтера на внесенні документів в облікову систему"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="features" ref={ref} className="py-16 md:py-24 relative overflow-hidden">
      <ParallaxBackground variant="minimal" />
      <FloatingElements density="minimal" theme="docs" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Як працює автоматичне розпізнавання накладних
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Від скану до документа в базі за 1 хвилину. Автоматично підтягуються: контрагенти, товари/послуги, ставки ПДВ.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-0 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary mr-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-semibold">{feature.title}</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* How it works section */}
        <motion.div
          className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              Чому обирають наш продукт для 1С та BAS
            </h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 mt-0.5">1</div>
                <div>
                  <h4 className="font-semibold mb-1">Завантажте PDF або скан прихідної накладної</h4>
                  <p className="text-muted-foreground text-sm">Підтримуються всі популярні формати документів</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 mt-0.5">2</div>
                <div>
                  <h4 className="font-semibold mb-1">Система розпізнає дані (OCR)</h4>
                  <p className="text-muted-foreground text-sm">Автоматичне визначення всіх ключових полів документа</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 mt-0.5">3</div>
                <div>
                  <h4 className="font-semibold mb-1">Автоматично підтягуються дані з бази</h4>
                  <p className="text-muted-foreground text-sm">Контрагенти, номенклатура і ставки ПДВ</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 mt-0.5">4</div>
                <div>
                  <h4 className="font-semibold mb-1">Документ одразу в вашій базі</h4>
                  <p className="text-muted-foreground text-sm">Готовий документ у 1С або BAS без ручного вводу</p>
                </div>
              </div>
            </div>
            <Button
              size="lg"
              className="mt-6"
              onClick={() => onContactClick('Отримати демо')}
            >
              Подивитися демо
            </Button>
          </div>

          <div className="flex justify-center">
            <div className="relative w-full max-w-sm rounded-3xl border border-border/40 bg-card/80 p-6 shadow-xl">
              <div className="absolute -top-12 right-4 h-24 w-24 rounded-full bg-primary/20 blur-3xl" />
              <div className="absolute -bottom-16 left-0 h-28 w-28 rounded-full bg-accent/20 blur-3xl" />

              <div className="relative flex flex-col items-center gap-5">
                <OwlMascot size="lg" animated showDocuments className="drop-shadow-xl" />

                <div className="space-y-3 text-center">
                  <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                    SmartDocs Flow
                  </p>
                  <p className="text-xl font-semibold text-foreground">
                    Від скану до готового документа у BAS чи 1С за 60 секунд.
                  </p>
                </div>

                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                    <p>Розпізнавання PDF та сканів з автоматичним визначенням полів.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                    <p>Підбір контрагентів, номенклатури та ставок ПДВ з вашої бази.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                    <p>Перевірка відповідностей та формування проводок без ручного вводу.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
})

export default Features
