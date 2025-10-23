import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { memo } from "react"

interface PricingProps {
  onContactClick: (service: string) => void
}

const Pricing = memo(function Pricing({ onContactClick }: PricingProps) {
  const plans = [
    {
      id: 'free',
      title: 'Free',
      price: 'Безкоштовно',
      description: 'до 10 документів / 5 000 токенів на місяць',
      features: [
        'базове розпізнавання PDF/сканів',
        'тестовий доступ до API'
      ],
      button: 'Спробувати безкоштовно',
      buttonVariant: 'outline' as const,
      popular: false
    },
    {
      id: 'startup',
      title: 'StartUp',
      price: 'від 2 000 грн / міс.',
      description: 'для малого бізнесу',
      features: [
        'до 200 документів / місяць',
        'інтеграція з 1С УТП та BAS Бухгалтерія',
        'базовий аудит документів'
      ],
      button: 'Обрати план',
      buttonVariant: 'default' as const,
      popular: true
    },
    {
      id: 'business',
      title: 'Business',
      price: 'від 6 000 грн / міс.',
      description: 'для компаній із регулярним документообігом',
      features: [
        'до 1 000 документів / місяць',
        'інтеграція з BAS ERP, КУП, Малий бізнес',
        'пріоритетна підтримка'
      ],
      button: 'Обрати план',
      buttonVariant: 'default' as const,
      popular: false
    },
    {
      id: 'enterprise',
      title: 'Enterprise',
      price: 'індивідуально',
      description: 'від 5 000 документів / місяць',
      features: [
        'SLA, API-пріоритет',
        'корпоративна безпека',
        'додаткові модулі (валідація ПДВ, автопроводки)'
      ],
      button: 'Запросити пропозицію',
      buttonVariant: 'outline' as const,
      popular: false
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  }

  const cardVariants = {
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
    <section id="pricing" className="py-16 md:py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Тарифи від 2 000 грн на місяць
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Прозора модель: кількість документів + токени. Ви платите тільки за використання
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {plans.map((plan) => (
            <motion.div key={plan.id} variants={cardVariants}>
              <Card className={`relative h-full ${plan.popular ? 'border-primary shadow-lg scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge variant="default" className="px-3 py-1">
                      Популярний вибір
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-xl font-bold">
                    {plan.title}
                  </CardTitle>
                  <div className="text-2xl font-bold text-primary">
                    {plan.price}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                </CardHeader>

                <CardContent className="pt-0">
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Check className="h-4 w-4 text-primary mt-0.5 mr-3 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={plan.buttonVariant}
                    className="w-full"
                    onClick={() => onContactClick(plan.button)}
                  >
                    {plan.button}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional pricing info */}
        <motion.div
          className="text-center mt-12 p-6 bg-muted rounded-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground">
            📌 Ціна залежить від кількості документів і додаткових модулів.
            Отримайте персональний розрахунок під ваш бізнес.
          </p>
        </motion.div>
      </div>
    </section>
  )
})

export default Pricing
