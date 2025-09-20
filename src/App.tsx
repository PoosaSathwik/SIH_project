import React, { useState, useEffect } from 'react';
import { Search, RefreshCw, Moon, Sun, HelpCircle, Bot } from 'lucide-react';
import { useSpeechSynthesis } from 'react-speech-kit';
import medicines from './data/medicines';
import { fetchMedicineData, getMedicineSuggestions } from './services/medicineAPI';
import { Medicine, Language } from './types/medicine';
import { translations } from './data/translations';
import MedicineCard from './components/MedicineCard';
import VoiceSearch from './components/VoiceSearch';
import LanguageSelector from './components/LanguageSelector';
import HelpModal from './components/HelpModal';
import AIFeatures from './components/AIFeatures';
import SearchSuggestions from './components/SearchSuggestions';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [darkMode, setDarkMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showAIFeatures, setShowAIFeatures] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
  const { speak } = useSpeechSynthesis();

  const t = (key: keyof typeof translations) => translations[key][language];

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Initialize speech recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = language === 'hi' ? 'hi-IN' : language === 'te' ? 'te-IN' : 'en-US';

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setSearchTerm(transcript);
        handleSearch(transcript);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      if (isListening) {
        recognition.start();
      }

      return () => {
        recognition.stop();
      };
    }
  }, [isListening, language]);

  // Handle search suggestions
  useEffect(() => {
    const getSuggestions = async () => {
      if (searchTerm.length >= 2 && showSuggestions) {
        setIsLoadingSuggestions(true);
        try {
          const suggestionList = await getMedicineSuggestions(searchTerm);
          setSuggestions(suggestionList);
        } catch (error) {
          console.error('Error fetching suggestions:', error);
          setSuggestions([]);
        }
        setIsLoadingSuggestions(false);
      } else {
        setSuggestions([]);
      }
    };

    const timeoutId = setTimeout(getSuggestions, 300);
    return () => clearTimeout(timeoutId);
  }, [searchTerm, showSuggestions]);

  const handleSearch = async (term?: string) => {
    const searchValue = term || searchTerm;
    if (!searchValue.trim()) return;

    setIsLoading(true);
    setShowSuggestions(false);
    speak({ text: `Searching for ${searchValue}` });

    try {
      // First try local database for faster response
      const localFound = medicines.find(medicine => 
        medicine.name.toLowerCase().includes(searchValue.toLowerCase())
      );

      if (localFound) {
        setSelectedMedicine(localFound);
        speak({ text: `Found ${localFound.name} in local database.` });
        setIsLoading(false);
        return;
      }

      // If not found locally, fetch from external APIs
      speak({ text: `Searching external databases for ${searchValue}` });
      const apiResult = await fetchMedicineData(searchValue);

      if (apiResult) {
        setSelectedMedicine(apiResult);
        speak({ text: `Found ${apiResult.name}. Displaying detailed information.` });
      } else {
        setSelectedMedicine(null);
        speak({ text: "Medicine not found in any database. Please check the spelling or try a different name." });
      }
    } catch (error) {
      console.error('Search error:', error);
      setSelectedMedicine(null);
      speak({ text: "An error occurred while searching. Please try again." });
    }

    setIsLoading(false);
  };

  const handleClear = () => {
    setSearchTerm('');
    setSelectedMedicine(null);
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const toggleVoiceSearch = () => {
    setIsListening(!isListening);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setSearchTerm(suggestion);
    setShowSuggestions(false);
    handleSearch(suggestion);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setShowSuggestions(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-all duration-300">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm sticky top-0 z-40 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
                <Bot className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                  Test and Trust
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Medicine Information System</p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3">
              <LanguageSelector currentLanguage={language} onLanguageChange={setLanguage} />
              
              <button
                onClick={() => setShowAIFeatures(!showAIFeatures)}
                className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 hover:bg-purple-200 dark:hover:bg-purple-800 transition-colors"
                title={t('aiFeatures')}
              >
                <Bot size={20} />
              </button>
              
              <button
                onClick={() => setShowHelp(true)}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                title={t('help')}
              >
                <HelpCircle size={20} />
              </button>
              
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                title={t('darkMode')}
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="mb-8">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <div className="flex gap-3 mb-4">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder={t('searchPlaceholder')}
                    value={searchTerm}
                    onChange={handleInputChange}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    disabled={isLoading}
                  />
                  <SearchSuggestions
                    searchTerm={searchTerm}
                    onSuggestionClick={handleSuggestionClick}
                    suggestions={suggestions}
                    isLoading={isLoadingSuggestions}
                  />
                </div>
                
                <VoiceSearch
                  onResult={setSearchTerm}
                  isListening={isListening}
                  onToggle={toggleVoiceSearch}
                />
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => handleSearch()}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-xl hover:from-blue-600 hover:to-teal-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isLoading || !searchTerm.trim()}
                >
                  <Search size={20} />
                  {t('searchButton')}
                </button>
                
                <button
                  onClick={handleClear}
                  className="px-6 py-3 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors disabled:opacity-50"
                  disabled={isLoading}
                >
                  <RefreshCw size={20} />
                </button>
              </div>
            </div>
            
            {/* Instructions */}
            <div className="text-center mt-4">
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {isLoading ? 'Searching multiple databases...' : t('searchInstructions')}
              </p>
            </div>
          </div>
        </div>

        {/* AI Features */}
        {showAIFeatures && (
          <div className="mb-8">
            <AIFeatures selectedMedicine={selectedMedicine} language={language} />
          </div>
        )}

        {/* Results Section */}
        {isLoading ? (
          <LoadingSpinner language={language} />
        ) : (
          <>
        {selectedMedicine ? (
          <div className="space-y-6">
            <MedicineCard medicine={selectedMedicine} language={language} />
          </div>
        ) : searchTerm && (
          <div className="text-center py-12">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 max-w-md mx-auto">
              <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search size={32} className="text-yellow-600 dark:text-yellow-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                {language === 'en' ? 'Medicine Not Found' :
                 language === 'hi' ? 'दवा नहीं मिली' :
                 'ఔషధం కనుగొనబడలేదు'}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {t('noResultsFound')}
              </p>
            </div>
          </div>
        )}
          </>
        )}

        {/* Welcome Screen */}
        {!selectedMedicine && !searchTerm && (
          <div className="text-center py-12">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Bot size={40} className="text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
                {language === 'en' ? 'Welcome to Test and Trust' :
                 language === 'hi' ? 'टेस्ट एंड ट्रस्ट में आपका स्वागत है' :
                 'టెస్ట్ అండ్ ట్రస్ట్‌కు స్వాగతం'}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                {language === 'en' ? 'Your trusted source for comprehensive medicine information. Search any medicine name and get detailed information from multiple databases including FDA, RxNav, and AI-powered sources.' :
                 language === 'hi' ? 'व्यापक दवा जानकारी के लिए आपका विश्वसनीय स्रोत। उपयोग, दुष्प्रभाव और सुरक्षा डेटा सहित विस्तृत जानकारी के साथ 1000+ दवाओं के हमारे डेटाबेस से खोजें।' :
                 'సమగ్ర ఔషధ సమాచారం కోసం మీ విశ్వసనీय మూలం. ఉపయోగాలు, దుష్ప్రభావాలు మరియు భద్రతా డేటాతో సహా వివరణాత్మక సమాచారంతో 1000+ ఔషధాల మా డేటాబేస్ నుండి వెతకండి.'}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <Search className="text-blue-500 mx-auto mb-2" size={24} />
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {language === 'en' ? 'Smart Search' : language === 'hi' ? 'स्मार्ट खोज' : 'స్మార్ట్ సెర్చ్'}
                  </p>
                </div>
                <div className="p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg">
                  <Bot className="text-teal-500 mx-auto mb-2" size={24} />
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {language === 'en' ? 'AI Features' : language === 'hi' ? 'AI सुविधाएं' : 'AI ఫీచర్‌లు'}
                  </p>
                </div>
                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <HelpCircle className="text-purple-500 mx-auto mb-2" size={24} />
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {language === 'en' ? 'Expert Help' : language === 'hi' ? 'विशेषज्ञ सहायता' : 'నిపుణుల సహాయం'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Help Modal */}
      <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} language={language} />

      {/* Footer */}
      <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {language === 'en' ? '© 2024 Test and Trust. All rights reserved. Always consult healthcare professionals for medical advice.' :
               language === 'hi' ? '© 2024 टेस्ट एंड ट्रस्ट। सभी अधिकार सुरक्षित। चिकित्सा सलाह के लिए हमेशा स्वास्थ्य सेवा पेशेवरों से सलाह लें।' :
               '© 2024 టెస్ట్ అండ్ ట్రస్ట్. అన్ని హక్కులు రిజర్వ్ చేయబడ్డాయి. వైద్య సలహా కోసం ఎల్లప్పుడూ ఆరోగ్య సంరక్షణ నిపుణులను సంప్రదించండి.'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;