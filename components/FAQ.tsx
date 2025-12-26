import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-white/10 rounded-lg bg-white/5 overflow-hidden transition-colors hover:border-electric-500/30">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
      >
        <span className="font-bold text-white text-lg pr-4">{question}</span>
        {isOpen ? <ChevronUp className="text-electric-400 flex-shrink-0" /> : <ChevronDown className="text-gray-400 flex-shrink-0" />}
      </button>
      <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5">
          {answer}
        </div>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "Do I need any prior design or AI experience?",
      answer: "Not at all. VIZ CLUB AI is designed for complete beginners. We start from the absolute basics and build up systematically. If you can follow step-by-step video instructions, you can succeed with this course."
    },
    {
      question: "What AI tools will I need?",
      answer: "We focus on the industry leaders: Midjourney, Kling AI, and Veo. Most have free trials or low-cost starter plans. We'll show you how to get the most out of them efficiently."
    },
    {
      question: "How long does it take to complete the course?",
      answer: "The core curriculum is about 12 hours of video content. Most students complete it in 2 weeks by dedicating an hour a day. You have lifetime access, so you can go at your own pace."
    },
    {
      question: "Can I really make money with AI visuals?",
      answer: "Yes. The demand is exploding. Our students are landing gigs for album covers, social media content, brand commercials, and pitch decks. The 'Agency Module' covers exactly how to find these clients."
    },
    {
      question: "What if I'm not satisfied with the course?",
      answer: "We offer a 14-day money-back guarantee. If you go through the content and don't feel it's worth 10x what you paid, just email us and we'll refund you. No hard feelings."
    },
    {
      question: "Do I get lifetime access?",
      answer: "Yes! You pay once and own it forever, including all future updates we add as AI technology evolves."
    }
  ];

  return (
    <section className="py-8 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            You got questions? I got answers.
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <FAQItem key={i} {...faq} />
          ))}
        </div>

        <div className="text-center mt-8 text-gray-500">
          Still have questions? <span className="text-electric-500">Email us at genzaiuniversity@gmail.com</span>
        </div>
      </div>
    </section>
  );
};

export default FAQ;