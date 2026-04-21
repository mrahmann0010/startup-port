import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Truck,
  Settings,
  FileText,
  CreditCard,
  RotateCcw,
  Minus,
} from "lucide-react";

const FAQSection = ({
  bgColor = "bg-white", // Editable via props
  padding = "py-20 px-6 md:px-12 lg:px-24", // Editable via props
}) => {
  const [activeTab, setActiveTab] = useState("Payments");

  const categories = [
    { id: "Shipping", icon: Truck },
    { id: "Tools", icon: Settings },
    { id: "General", icon: FileText },
    { id: "Payments", icon: CreditCard },
    { id: "Returns", icon: RotateCcw },
  ];

  const faqData = {
    Payments: [
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major credit cards, debit cards, bank transfers, and popular digital payment platforms including PayPal, Apple Pay.",
      },
      {
        question: "Is my payment information secure?",
        answer:
          "Absolutely. We use SSL encryption and PCI DSS compliance standards to ensure all payment information is processed securely and safely.",
      },
      {
        question: "Can I get an invoice for my purchase?",
        answer:
          "Yes, invoices are automatically generated and sent to your email immediately after a successful transaction.",
      },
      {
        question: "Do you offer installment plans or financing options?",
        answer:
          "Currently, we support monthly billing cycles. Specific financing options vary by region and total order value.",
      },
    ],
    // You can expand other categories here...
  };

  return (
    <section
      className={`${bgColor} ${padding} transition-all duration-300 font-sans`}
    >
      <div className="max-w-6xl mx-auto text-center">
        {/* Header Section */}
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="underline decoration-1 underline-offset-8">
            Common Questions
          </span>{" "}
          Answered
        </h2>
        <p className="text-gray-500 text-lg mb-12">
          Leverage artificial intelligence algorithms to provide users with
          valuable insights
        </p>

        {/* Dynamic Tabs Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-16">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex flex-col items-center justify-center p-8 rounded-xl border transition-all duration-300 ${
                  isActive
                    ? "bg-[#121212] border-[#121212] text-white shadow-xl scale-105"
                    : "bg-[#f8f8f8] border-transparent text-gray-600 hover:bg-gray-100"
                }`}
              >
                <Icon size={28} strokeWidth={1.5} className="mb-4" />
                <span className="font-medium text-sm md:text-base">
                  {cat.id}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated FAQ Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <AnimatePresence mode="wait">
            {(faqData[activeTab] || []).map((faq, index) => (
              <motion.div
                key={`${activeTab}-${index}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                className="p-8 border border-gray-100 rounded-xl bg-white hover:shadow-md transition-shadow"
              >
                <div className="flex gap-4">
                  <div className="mt-1">
                    <Minus size={18} className="text-gray-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#121212] text-lg mb-3">
                      {faq.question}
                    </h4>
                    <p className="text-gray-500 leading-relaxed text-sm md:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
