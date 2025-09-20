import React from 'react';
import { CheckCircle, XCircle, Download, Calendar, Building, Package } from 'lucide-react';
import jsPDF from 'jspdf';
import { Medicine, Language } from '../types/medicine';
import { translations } from '../data/translations';

interface MedicineCardProps {
  medicine: Medicine;
  language: Language;
}

const MedicineCard: React.FC<MedicineCardProps> = ({ medicine, language }) => {
  const t = (key: keyof typeof translations) => translations[key][language];

  const downloadPDF = () => {
    const pdf = new jsPDF();
    const pageWidth = pdf.internal.pageSize.getWidth();
    const margin = 20;
    let yPosition = margin;
    
    // Title
    pdf.setFontSize(20);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Test and Trust - Medicine Information', margin, yPosition);
    yPosition += 20;
    
    // Medicine details
    const details = [
      { label: t('medicineName'), value: medicine.name },
      { label: t('uses'), value: medicine.uses },
      { label: t('manufacturer'), value: medicine.manufacturer },
      { label: t('manufacturingDate'), value: medicine.manufacturingDate },
      { label: t('expiryDate'), value: medicine.expiryDate },
      { label: t('category'), value: medicine.category },
      { label: t('dosage'), value: medicine.dosage },
      { label: t('price'), value: medicine.price },
      { label: t('composition'), value: medicine.composition },
      { label: t('storage'), value: medicine.storage },
      { label: t('genuineProduct'), value: medicine.isGenuine ? t('yes') : t('no') }
    ];
    
    pdf.setFontSize(12);
    details.forEach(detail => {
      pdf.setFont('helvetica', 'bold');
      pdf.text(detail.label + ':', margin, yPosition);
      pdf.setFont('helvetica', 'normal');
      
      const splitText = pdf.splitTextToSize(detail.value, pageWidth - margin * 2 - 60);
      pdf.text(splitText, margin + 60, yPosition);
      yPosition += splitText.length * 6 + 5;
      
      if (yPosition > 250) {
        pdf.addPage();
        yPosition = margin;
      }
    });
    
    // Arrays
    const arrays = [
      { label: t('advantages'), items: medicine.advantages },
      { label: t('disadvantages'), items: medicine.disadvantages },
      { label: t('sideEffects'), items: medicine.sideEffects },
      { label: t('activeIngredients'), items: medicine.activeIngredients },
      { label: t('interactions'), items: medicine.interactions },
      { label: t('contraindications'), items: medicine.contraindications }
    ];
    
    arrays.forEach(array => {
      if (yPosition > 230) {
        pdf.addPage();
        yPosition = margin;
      }
      
      pdf.setFont('helvetica', 'bold');
      pdf.text(array.label + ':', margin, yPosition);
      yPosition += 10;
      
      pdf.setFont('helvetica', 'normal');
      array.items.forEach(item => {
        const splitText = pdf.splitTextToSize('• ' + item, pageWidth - margin * 2);
        pdf.text(splitText, margin + 10, yPosition);
        yPosition += splitText.length * 6 + 2;
        
        if (yPosition > 250) {
          pdf.addPage();
          yPosition = margin;
        }
      });
      yPosition += 5;
    });
    
    pdf.save(`${medicine.name.replace(/\s+/g, '_')}_info.pdf`);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{medicine.name}</h2>
          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <Package size={16} />
              {medicine.category}
            </span>
            <span className="flex items-center gap-1">
              <Building size={16} />
              {medicine.manufacturer}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={downloadPDF}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            title={t('downloadPDF')}
          >
            <Download size={18} />
            <span className="hidden sm:inline">PDF</span>
          </button>
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
            medicine.isGenuine 
              ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' 
              : 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300'
          }`}>
            {medicine.isGenuine ? <CheckCircle size={16} /> : <XCircle size={16} />}
            {medicine.isGenuine ? t('yes') : t('no')}
          </div>
        </div>
      </div>

      {/* Basic Information Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h3 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">{t('uses')}</h3>
            <p className="text-gray-700 dark:text-gray-300">{medicine.uses}</p>
          </div>
          
          <div className="p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg">
            <h3 className="font-semibold text-teal-800 dark:text-teal-300 mb-2">{t('dosage')}</h3>
            <p className="text-gray-700 dark:text-gray-300">{medicine.dosage}</p>
          </div>
          
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <h3 className="font-semibold text-purple-800 dark:text-purple-300 mb-2">{t('price')}</h3>
            <p className="text-gray-700 dark:text-gray-300">{medicine.price}</p>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <h3 className="font-semibold text-gray-800 dark:text-gray-300 mb-3">{t('manufacturingDate')} & {t('expiryDate')}</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                <Calendar size={16} />
                <span className="text-sm">{t('manufacturingDate')}: {medicine.manufacturingDate}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                <Calendar size={16} />
                <span className="text-sm">{t('expiryDate')}: {medicine.expiryDate}</span>
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
            <h3 className="font-semibold text-orange-800 dark:text-orange-300 mb-2">{t('composition')}</h3>
            <p className="text-gray-700 dark:text-gray-300 text-sm">{medicine.composition}</p>
          </div>
          
          <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
            <h3 className="font-semibold text-indigo-800 dark:text-indigo-300 mb-2">{t('storage')}</h3>
            <p className="text-gray-700 dark:text-gray-300 text-sm">{medicine.storage}</p>
          </div>
        </div>
      </div>

      {/* Detailed Information */}
      <div className="space-y-6">
        {/* Advantages */}
        <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <h3 className="font-semibold text-green-800 dark:text-green-300 mb-3">{t('advantages')}</h3>
          <ul className="space-y-1">
            {medicine.advantages.map((advantage, index) => (
              <li key={index} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                <span>{advantage}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Disadvantages */}
        <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
          <h3 className="font-semibold text-red-800 dark:text-red-300 mb-3">{t('disadvantages')}</h3>
          <ul className="space-y-1">
            {medicine.disadvantages.map((disadvantage, index) => (
              <li key={index} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                <XCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                <span>{disadvantage}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Side Effects */}
        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <h3 className="font-semibold text-yellow-800 dark:text-yellow-300 mb-3">{t('sideEffects')}</h3>
          <div className="flex flex-wrap gap-2">
            {medicine.sideEffects.map((effect, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-yellow-200 dark:bg-yellow-800 text-yellow-800 dark:text-yellow-200 text-sm rounded-full"
              >
                {effect}
              </span>
            ))}
          </div>
        </div>

        {/* Active Ingredients */}
        <div className="p-4 bg-cyan-50 dark:bg-cyan-900/20 rounded-lg">
          <h3 className="font-semibold text-cyan-800 dark:text-cyan-300 mb-3">{t('activeIngredients')}</h3>
          <div className="flex flex-wrap gap-2">
            {medicine.activeIngredients.map((ingredient, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-cyan-200 dark:bg-cyan-800 text-cyan-800 dark:text-cyan-200 text-sm rounded-full"
              >
                {ingredient}
              </span>
            ))}
          </div>
        </div>

        {/* Drug Interactions & Contraindications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-pink-50 dark:bg-pink-900/20 rounded-lg">
            <h3 className="font-semibold text-pink-800 dark:text-pink-300 mb-3">{t('interactions')}</h3>
            <ul className="space-y-1">
              {medicine.interactions.map((interaction, index) => (
                <li key={index} className="text-gray-700 dark:text-gray-300 text-sm">
                  • {interaction}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
            <h3 className="font-semibold text-amber-800 dark:text-amber-300 mb-3">{t('contraindications')}</h3>
            <ul className="space-y-1">
              {medicine.contraindications.map((contraindication, index) => (
                <li key={index} className="text-gray-700 dark:text-gray-300 text-sm">
                  • {contraindication}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicineCard;