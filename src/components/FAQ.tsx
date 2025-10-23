import { motion } from "framer-motion"
import { useInView } from "@/hooks/useInView"
import { OwlMascot } from "@/components"
import { memo, useState, useCallback } from "react"
import { ChevronDown } from "lucide-react"

const FAQ = memo(function FAQ() {
  const [ref, isInView] = useInView({ threshold: 0.1 })
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())

  const faqItems = [
    {
      question: "Як автоматично завантажити накладні у BAS?",
      answer: "Наш модуль дозволяє завантажити PDF чи скан накладної, система розпізнає дані (OCR) та автоматично створює документ у BAS з правильними контрагентами, номенклатурою та ставками ПДВ."
    },
    {
      question: "Чи працює рішення з 1С:Підприємство?",
      answer: "Так, ми підтримуємо популярні конфігурації 1С:Підприємство, включно з бухгалтерськими модулями. Документи завантажуються без ручного введення."
    },
    {
      question: "Які документи можна розпізнавати?",
      answer: "Сервіс працює з прихідними накладними, актами, рахунками-фактурами та іншими первинними бухгалтерськими документами."
    },
    {
      question: "Чи підбирає система контрагентів і товари автоматично?",
      answer: "Так, при завантаженні документа програма шукає відповідних контрагентів і номенклатуру у вашій базі та підтягує їх у документ."
    },
    {
      question: "Як система працює з ПДВ?",
      answer: "Модуль автоматично визначає ставки ПДВ у накладних і враховує їх відповідно до українського законодавства."
    },
    {
      question: "Чи можна завантажувати скановані документи?",
      answer: "Так, рішення підтримує як PDF, так і відскановані накладні та фото документів."
    },
    {
      question: "Чи складно інтегрувати модуль у мою базу?",
      answer: "Інтеграція займає мінімум часу. Продукт легко підключається до ваших існуючих конфігурацій BAS чи 1С без складних налаштувань."
    },
    {
      question: "Для кого найкраще підходить продукт?",
      answer: "Рішення створене для бухгалтерів, фінансових відділів, торгових компаній, дистриб'юторів та підприємств з великим документообігом."
    }
  ]

  const toggleItem = useCallback((index: number) => {
    setOpenItems(prev => {
      const newSet = new Set(prev)
      if (newSet.has(index)) {
        newSet.delete(index)
      } else {
        newSet.add(index)
      }
      return newSet
    })
  }, [])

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="faq" ref={ref} className="py-16 md:py-24 bg-secondary/10">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Питання та відповіді
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Відповіді на найпопулярніші питання про автоматизацію документообігу
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* FAQ Items */}
          <motion.div
            className="lg:col-span-2"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <div className="space-y-4">
              {faqItems.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="border border-border rounded-lg overflow-hidden bg-card"
                >
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                  >
                    <h3 className="font-semibold text-foreground pr-4">
                      {item.question}
                    </h3>
                    <motion.div
                      animate={{ rotate: openItems.has(index) ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex-shrink-0"
                    >
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    </motion.div>
                  </button>

                  <motion.div
                    initial={false}
                    animate={{
                      height: openItems.has(index) ? "auto" : 0,
                      opacity: openItems.has(index) ? 1 : 0
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4">
                      <p className="text-muted-foreground leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="flex justify-center lg:justify-start items-start"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative w-full max-w-sm rounded-3xl border border-border/40 bg-card/80 p-6 shadow-xl">
              <div className="absolute -top-10 left-6 h-20 w-20 rounded-full bg-primary/20 blur-3xl" />
              <div className="absolute -bottom-12 right-0 h-24 w-24 rounded-full bg-accent/20 blur-3xl" />

              <div className="relative flex flex-col items-center gap-5 text-center">
                <OwlMascot size="md" animated showDocuments className="drop-shadow-xl" />

                <div className="space-y-3">
                  <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
                    Підказка
                  </p>
                  <p className="text-lg font-semibold text-foreground">
                    Наша команда супроводжує впровадження SmartDocs та допомагає з інтеграцією у вашу інформаційну базу.
                  </p>
                </div>

                <div className="space-y-2 text-sm text-muted-foreground text-left">
                  <p>• Покрокові інструкції та відео для бухгалтерів.</p>
                  <p>• Персональна підтримка під час імпорту документів.</p>
                  <p>• Навчальні сесії для всієї команди користувачів.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
})

export default FAQ
