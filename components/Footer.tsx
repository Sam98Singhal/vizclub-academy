import React, { useState } from 'react';
import { Instagram, X } from 'lucide-react';

const Footer: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | 'refund' | null>(null);

  const closeModal = () => setActiveModal(null);

  const ModalContent = () => {
    if (!activeModal) return null;

    let title = "";
    let content = null;

    switch (activeModal) {
      case 'privacy':
        title = "Privacy Policy";
        content = (
          <div className="space-y-4 text-sm text-gray-300">
            <p><strong>1. Introduction</strong><br/>Welcome to VIZCLUB AI. We respect your privacy and are committed to protecting your personal data.</p>
            <p><strong>2. Data We Collect</strong><br/>We may collect personal identification information (Name, email address, payment details via Stripe) when you enroll in our course.</p>
            <p><strong>3. How We Use Your Data</strong><br/>To process your order, manage your account, and email you with special offers on other products and services we offer.</p>
            <p><strong>4. Data Security</strong><br/>We implement security measures to maintain the safety of your personal information. Payment transactions are processed through Stripe and are not stored or processed on our servers.</p>
          </div>
        );
        break;
      case 'terms':
        title = "Terms & Conditions";
        content = (
          <div className="space-y-4 text-sm text-gray-300">
            <p><strong>1. Acceptance of Terms</strong><br/>By accessing this website and purchasing our course, you agree to be bound by these Terms and Conditions.</p>
            <p><strong>2. License</strong><br/>VIZCLUB AI grants you a revocable, non-exclusive, non-transferable, limited license to access the course materials for personal, non-commercial use.</p>
            <p><strong>3. Intellectual Property</strong><br/>All content, including videos, text, and prompts, is the property of VIZCLUB AI.</p>
            <p><strong>4. Limitation of Liability</strong><br/>VIZCLUB AI shall not be held liable for any damages arising out of the use or inability to use the materials on this website.</p>
          </div>
        );
        break;
      case 'refund':
        title = "Refund & Return Policy";
        content = (
          <div className="space-y-4 text-sm text-gray-300">
            <p><strong>14-Day Money-Back Guarantee</strong></p>
            <p>We stand behind the quality of our training. If you are not satisfied with the course, you have 14 days from the date of purchase to request a full refund.</p>
            <p><strong>How to Request</strong></p>
            <p>To start a return, you can contact us at <span className="text-electric-400">genzaiuniversity@gmail.com</span>. If your return is accepted, we will initiate the refund to your original payment method immediately.</p>
            <p><strong>Exceptions</strong></p>
            <p>Refunds may be denied if there is evidence of account sharing or if the course has been fully downloaded/completed in a manner that suggests abuse of this policy.</p>
          </div>
        );
        break;
    }

    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={closeModal}></div>
        <div className="relative bg-luxury-black border border-white/10 rounded-xl p-6 md:p-8 max-w-lg w-full max-h-[80vh] overflow-y-auto shadow-2xl animate-fade-in-up">
          <button onClick={closeModal} className="absolute top-4 right-4 text-gray-400 hover:text-white">
            <X size={24} />
          </button>
          <h3 className="text-2xl font-display font-bold text-white mb-6">{title}</h3>
          {content}
        </div>
      </div>
    );
  };

  return (
    <>
      <footer className="bg-black border-t border-white/10 pt-4 pb-32 md:pb-16 relative z-10">
        <div className="container mx-auto px-6 flex flex-col items-center text-center gap-8">
          
          {/* Links */}
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 text-gray-400 text-sm">
            <button onClick={() => setActiveModal('privacy')} className="hover:text-white transition-colors">Privacy Policy</button>
            <span className="text-white/20 hidden md:inline">|</span>
            <button onClick={() => setActiveModal('terms')} className="hover:text-white transition-colors">Terms & Conditions</button>
            <span className="text-white/20 hidden md:inline">|</span>
            <button onClick={() => setActiveModal('refund')} className="hover:text-white transition-colors">Refund & Return Policy</button>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-8">
            {/* Instagram Icon */}
            <a href="https://instagram.com/visualclubai" target="_blank" rel="noopener noreferrer" className="text-white hover:text-electric-500 transition-colors transform hover:scale-110">
              <div className="bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-600 rounded-lg p-[1px]">
                 <div className="bg-black rounded-[7px] p-1.5 hover:bg-transparent transition-colors duration-300">
                    <Instagram size={24} className="text-white" />
                 </div>
              </div>
              <span className="sr-only">Instagram</span>
            </a>
          </div>

          {/* Copyright */}
          <div className="space-y-2">
             <p className="text-gray-500 text-sm">© 2025 genzaiuniversity. All rights reserved.</p>
          </div>

        </div>
      </footer>
      <ModalContent />
    </>
  );
};

export default Footer;