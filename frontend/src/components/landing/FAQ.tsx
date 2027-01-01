import { useState } from 'react'
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

import GoldSphere from  './GlowingSphere'

const questions = [
  {
    question: 'What is Pactora?',
    answer:
      'Pactora is a confidential AI treasury platform that helps businesses manage and control spending by autonomous AI agents.',
  },
  {
    question: 'How does encrypted spending work?',
    answer:
      'Pactora is designed to use fully homomorphic encryption to evaluate spending policies without exposing sensitive budget information.',
  },
  {
    question: 'Can I control my AI agents?',
    answer:
      'Yes. Treasury owners can register agents, define spending limits, and configure payment approval policies.',
  },
  {
    question: 'How are payments approved?',
    answer:
      'Payment requests are evaluated against treasury policies before they are approved or rejected.',
  },
  {
    question: 'Which blockchain does Pactora use?',
    answer:
      'Pactora is being developed for the BNB Chain ecosystem, with its initial implementation targeting testnet.',
  },
]

export default function FAQ() {
  const [active, setActive] = useState<number | null>(0)
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-transparent py-16 text-white lg:py-24"
    >
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-2 lg:gap-12">

        {/* Golden rotating particle sphere */}
        <motion.div
          className="relative flex w-full items-center justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <GoldSphere />
        </motion.div>

        {/* FAQ content */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#F0B90B]">
            Frequently asked questions
          </p>

          <h2 className="mb-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Questions, answered.
          </h2>

          <p className="mb-8 max-w-lg leading-relaxed text-[#96969F]">
            Everything you need to know about Pactora
            and confidential AI treasury management.
          </p>

          <div className="border-t border-white/10">
            {questions.map((item, index) => (
              <div
                key={item.question}
                className="border-b border-white/10"
              >
                <button
                  type="button"
                  aria-expanded={active === index}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() =>
                    setActive(
                      active === index ? null : index
                    )
                  }
                  className="flex w-full items-center justify-between gap-5 py-5 text-left"
                >
                  <span
                    className={`font-medium transition-colors ${
                      active === index
                        ? 'text-[#F0B90B]'
                        : 'text-white'
                    }`}
                  >
                    {item.question}
                  </span>

                  <span className="shrink-0 text-[#F0B90B]">
                    {active === index ? (
                      <Minus size={19} />
                    ) : (
                      <Plus size={19} />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {active === index && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: 'auto',
                        opacity: 1,
                      }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-6 leading-relaxed text-[#96969F]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}