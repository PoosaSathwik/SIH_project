import React from 'react';
import { Bot } from 'lucide-react';
import { Language } from '../types/medicine';
import { translations } from '../data/translations';

interface LoadingSpinnerProps {
  message?: string;
  language?: Language;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ message, language = 'en' }) => {
  const t = (key: keyof typeof translations) => translations[key][language];
  
  const defaultMessage = message || t('searchingDatabases');
  
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 max-w-md mx-auto">
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center mb-4">
              <Bot size={32} className="text-white" />
            </div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-blue-200 dark:border-blue-800 rounded-2xl animate-ping"></div>
          </div>
          
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
              {t('searching')}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {defaultMessage}
            </p>
            
            <div className="flex justify-center space-x-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;