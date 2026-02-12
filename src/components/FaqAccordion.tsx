import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "Recebo o PDF na hora após a compra?",
    answer: "Sim! Imediatamente após a confirmação do pagamento, você recebe o acesso ao PDF completo no seu e-mail. Sem espera, sem complicação. Em menos de 2 minutos você já estará lendo o material."
  },
  {
    question: "Serve para quem é iniciante e nunca vendeu nada?",
    answer: "Com certeza! O PDF Gabriel foi criado especialmente para iniciantes. O método começa do zero absoluto e vai te guiando passo a passo, com uma linguagem simples e exemplos práticos. Você não precisa de nenhuma experiência prévia."
  },
  {
    question: "E se eu não gostar? Tem garantia?",
    answer: "Você tem 7 dias de garantia incondicional. Se por qualquer motivo você sentir que o material não é para você, basta enviar um e-mail e devolvemos 100% do seu investimento. Sem perguntas, sem burocracia. O risco é todo nosso."
  },
  {
    question: "Funciona para qualquer tipo de produto ou serviço?",
    answer: "Sim! As técnicas ensinadas no PDF Gabriel são universais. Funcionam para produtos físicos, digitais, serviços, freelancers, e até para quem quer se vender melhor no mercado de trabalho. Vendas é uma habilidade que serve para TUDO."
  },
  {
    question: "Por que o preço está tão baixo? Qual é o truque?",
    answer: "Não tem truque. Este é o preço de lançamento — uma estratégia para que mais pessoas conheçam o método e gerem resultados reais (e depoimentos). O preço vai subir em breve para o valor original sem aviso prévio."
  }
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-3 max-w-3xl mx-auto">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="rounded-xl border border-[rgba(212,175,55,0.1)] overflow-hidden"
          style={{ background: 'rgba(30, 41, 59, 0.5)', backdropFilter: 'blur(8px)' }}
        >
          <button
            onClick={() => toggle(index)}
            className="w-full flex items-center justify-between p-5 md:p-6 text-left cursor-pointer group"
          >
            <span className="text-base md:text-lg font-semibold text-[#e2e8f0] pr-4 group-hover:text-[#D4AF37] transition-colors">
              {faq.question}
            </span>
            <motion.div
              animate={{ rotate: openIndex === index ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="flex-shrink-0"
            >
              <ChevronDown className="w-5 h-5 text-[#D4AF37]" />
            </motion.div>
          </button>
          <AnimatePresence>
            {openIndex === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <p className="px-5 md:px-6 pb-5 md:pb-6 text-[#94a3b8] leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
