import React from 'react';
import { X, Search, Mic, Download, Moon, Bot, Shield } from 'lucide-react';
import { Language } from '../types/medicine';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose, language }) => {
  if (!isOpen) return null;

  const helpContent = {
    en: {
      title: "How to Use Test and Trust",
      sections: [
        {
          icon: Search,
          title: "Medicine Search",
          content: "Type any medicine name in the search box and press Enter or click the search button. Our database contains 1000+ medicines with detailed information."
        },
        {
          icon: Mic,
          title: "Voice Search",
          content: "Click the microphone button to search using voice. Speak clearly and say the medicine name. The system will automatically search for it."
        },
        {
          icon: Bot,
          title: "AI Features",
          content: "Use our AI-powered features to check drug interactions, find alternatives, search by symptoms, and get dosage recommendations."
        },
        {
          icon: Download,
          title: "Download PDF",
          content: "After searching for a medicine, click the 'Download PDF' button to save the complete medicine information as a PDF file."
        },
        {
          icon: Moon,
          title: "Dark Mode",
          content: "Toggle between light and dark modes using the moon/sun icon in the top right corner for comfortable viewing."
        },
        {
          icon: Shield,
          title: "Medicine Information",
          content: "Each medicine entry includes: Name, Uses, Manufacturer, Dates, Advantages, Disadvantages, Side Effects, and Authenticity status."
        }
      ]
    },
    hi: {
      title: "टेस्ट एंड ट्रस्ट का उपयोग कैसे करें",
      sections: [
        {
          icon: Search,
          title: "दवा खोज",
          content: "खोज बॉक्स में कोई भी दवा का नाम टाइप करें और एंटर दबाएं या खोज बटन पर क्लिक करें। हमारे डेटाबेस में विस्तृत जानकारी के साथ 1000+ दवाएं हैं।"
        },
        {
          icon: Mic,
          title: "आवाज़ से खोज",
          content: "आवाज़ का उपयोग करके खोजने के लिए माइक्रोफोन बटन पर क्लिक करें। स्पष्ट रूप से बोलें और दवा का नाम कहें।"
        },
        {
          icon: Bot,
          title: "AI सुविधाएं",
          content: "दवा पारस्परिक क्रिया जांचने, विकल्प खोजने, लक्षणों से खोजने और खुराक सिफारिशें प्राप्त करने के लिए AI-संचालित सुविधाओं का उपयोग करें।"
        },
        {
          icon: Download,
          title: "PDF डाउनलोड",
          content: "दवा खोजने के बाद, पूरी दवा की जानकारी को PDF फ़ाइल के रूप में सहेजने के लिए 'PDF डाउनलोड करें' बटन पर क्लिक करें।"
        },
        {
          icon: Moon,
          title: "डार्क मोड",
          content: "आरामदायक देखने के लिए ऊपरी दाएं कोने में चांद/सूरज आइकन का उपयोग करके लाइट और डार्क मोड के बीच टॉगल करें।"
        },
        {
          icon: Shield,
          title: "दवा की जानकारी",
          content: "प्रत्येक दवा की प्रविष्टि में शामिल है: नाम, उपयोग, निर्माता, तारीखें, फायदे, नुकसान, दुष्प्रभाव, और प्रामाणिकता स्थिति।"
        }
      ]
    },
    te: {
      title: "టెస్ట్ అండ్ ట్రస్ట్ ఎలా ఉపయోగించాలి",
      sections: [
        {
          icon: Search,
          title: "ఔషధ వెతుకులాట",
          content: "సెర్చ్ బాక్స్‌లో ఏదైనా ఔషధ పేరు టైప్ చేసి ఎంటర్ నొక్కండి లేదా సెర్చ్ బటన్ క్లిక్ చేయండి. మా డేటాబేస్‌లో వివరణాత్మక సమాచారంతో 1000+ ఔషధాలు ఉన్నాయి."
        },
        {
          icon: Mic,
          title: "వాయిస్ సెర్చ్",
          content: "వాయిస్ ఉపయోగించి వెతకడానికి మైక్రోఫోన్ బటన్ క్లిక్ చేయండి. స్పష్టంగా మాట్లాడండి మరియు ఔషధ పేరు చెప్పండి."
        },
        {
          icon: Bot,
          title: "AI ఫీచర్‌లు",
          content: "డ్రగ్ ఇంటరాక్షన్‌లను తనిఖీ చేయడానికి, ప్రత్యామ్నాయాలను కనుగొనడానికి, లక్షణాలతో వెతకడానికి మరియు మోతాదు సిఫార్సులను పొందడానికి AI-పవర్డ్ ఫీచర్‌లను ఉపయోగించండి."
        },
        {
          icon: Download,
          title: "PDF డౌన్‌లోడ్",
          content: "ఔషధం వెతికిన తర్వాత, పూర్తి ఔషధ సమాచారాన్ని PDF ఫైల్‌గా సేవ్ చేయడానికి 'PDF డౌన్‌లోడ్' బటన్ క్లిక్ చేయండి."
        },
        {
          icon: Moon,
          title: "డార్క్ మోడ్",
          content: "సౌకర్యవంతమైన వీక్షణ కోసం ఎగువ కుడి మూలలో చంద్రుడు/సూర్యుడు చిహ్నాన్ని ఉపయోగించి లైట్ మరియు డార్క్ మోడ్‌ల మధ్య మార్చండి."
        },
        {
          icon: Shield,
          title: "ఔషధ సమాచారం",
          content: "ప్రతి ఔషధ ఎంట్రీలో ఉన్నాయి: పేరు, ఉపయోగాలు, తయారీదారు, తేదీలు, ప్రయోజనాలు, అప్రయోజనాలు, దుష్ప్రభావాలు మరియు ప్రామాణికత స్థితి."
        }
      ]
    }
  };

  const content = helpContent[language];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{content.title}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X size={24} className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          {content.sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <Icon size={24} className="text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">{section.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{section.content}</p>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 rounded-b-xl">
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
            {language === 'en' ? 'For medical emergencies, always consult a healthcare professional.' :
             language === 'hi' ? 'चिकित्सा आपातकाल के लिए, हमेशा एक स्वास्थ्य सेवा पेशेवर से सलाह लें।' :
             'వైద్య అత్యవసర పరిస్థితుల కోసం, ఎల్లప్పుడూ ఆరోగ్య సంరక్షణ నిపుణుడిని సంప్రదించండి।'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default HelpModal;