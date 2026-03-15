
import React from 'react';
import { Crown, CheckCircle, X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const PremiumModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden animate-bounceIn">
        <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-white"
        >
            <X className="w-6 h-6" />
        </button>

        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 text-center text-white">
            <div className="mx-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm">
                <Crown className="w-8 h-8 text-yellow-300" />
            </div>
            <h2 className="text-2xl font-bold mb-1">Passa a Premium</h2>
            <p className="text-indigo-100">Sblocca il potenziale del tuo frigo.</p>
        </div>

        <div className="p-8">
            <div className="space-y-4 mb-8">
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Generazioni illimitate
                </div>
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Modelli AI più intelligenti
                </div>
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Salvataggio ricette illimitato
                </div>
            </div>

            <div className="bg-gray-50 dark:bg-slate-800 rounded-xl p-4 border border-gray-100 dark:border-slate-700 mb-6 text-center">
                <span className="text-3xl font-bold text-gray-900 dark:text-white">3,99€</span>
                <span className="text-gray-500 dark:text-gray-400"> / mese</span>
            </div>

            {/* Integration Note: This button would link to Stripe Checkout */}
            <button 
                onClick={() => alert("Funzionalità di pagamento in arrivo! Controlla più tardi.")}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-indigo-200 dark:shadow-indigo-900/50 transition-all transform hover:-translate-y-0.5"
            >
                Inizia ora
            </button>
            <p className="text-center text-xs text-gray-400 mt-4">Disdici quando vuoi. Rinnovo automatico.</p>
        </div>
      </div>
    </div>
  );
};

export default PremiumModal;
