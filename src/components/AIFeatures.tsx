import React, { useState } from 'react';
import { Bot, AlertTriangle, Lightbulb, Activity } from 'lucide-react';
import { Medicine } from '../types/medicine';
import medicines from '../data/medicines';

interface AIFeaturesProps {
  selectedMedicine?: Medicine;
  language: string;
}

const AIFeatures: React.FC<AIFeaturesProps> = ({ selectedMedicine, language }) => {
  const [activeTab, setActiveTab] = useState<'interactions' | 'alternatives' | 'symptoms' | 'dosage'>('interactions');
  const [symptomInput, setSymptomInput] = useState('');
  const [recommendations, setRecommendations] = useState<Medicine[]>([]);

  const checkInteractions = () => {
    if (!selectedMedicine) return [];
    return medicines
      .filter(med => 
        med.id !== selectedMedicine.id && 
        med.interactions.some(interaction => 
          selectedMedicine.activeIngredients.some(ingredient => 
            interaction.toLowerCase().includes(ingredient.toLowerCase())
          )
        )
      )
      .slice(0, 3);
  };

  const findAlternatives = () => {
    if (!selectedMedicine) return [];
    return medicines
      .filter(med => 
        med.category === selectedMedicine.category && 
        med.id !== selectedMedicine.id
      )
      .slice(0, 4);
  };

  const searchBySymptoms = () => {
    if (!symptomInput.trim()) return;
    
    const symptomKeywords = symptomInput.toLowerCase().split(' ');
    const results = medicines
      .filter(med =>
        symptomKeywords.some(keyword =>
          med.uses.toLowerCase().includes(keyword) ||
          med.category.toLowerCase().includes(keyword)
        )
      )
      .slice(0, 5);
    
    setRecommendations(results);
  };

  const getDosageRecommendation = () => {
    if (!selectedMedicine) return '';
    
    const baseRecommendation = selectedMedicine.dosage;
    const aiInsight = `AI Recommendation: ${baseRecommendation}. Always consult your healthcare provider for personalized dosing based on your age, weight, and medical condition.`;
    
    return aiInsight;
  };

  const tabs = [
    { id: 'interactions', icon: AlertTriangle, label: 'Drug Interactions', color: 'text-red-500' },
    { id: 'alternatives', icon: Lightbulb, label: 'Alternatives', color: 'text-yellow-500' },
    { id: 'symptoms', icon: Activity, label: 'Symptom Search', color: 'text-green-500' },
    { id: 'dosage', icon: Bot, label: 'AI Dosage', color: 'text-blue-500' }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <Bot className="text-blue-500" size={24} />
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">AI-Powered Features</h2>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <Icon size={16} className={activeTab === tab.id ? tab.color : ''} />
              <span className="text-sm font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {activeTab === 'interactions' && (
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Potential Drug Interactions</h3>
            {selectedMedicine ? (
              <div className="space-y-2">
                {checkInteractions().length > 0 ? (
                  checkInteractions().map(med => (
                    <div key={med.id} className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                      <div className="flex items-center gap-2">
                        <AlertTriangle size={16} className="text-red-500" />
                        <span className="font-medium text-red-700 dark:text-red-300">{med.name}</span>
                      </div>
                      <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                        May interact with {selectedMedicine.name}. Consult your doctor.
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                    <p className="text-green-700 dark:text-green-300">No major interactions found in our database.</p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">Select a medicine to check for interactions.</p>
            )}
          </div>
        )}

        {activeTab === 'alternatives' && (
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Alternative Medicines</h3>
            {selectedMedicine ? (
              <div className="grid gap-3">
                {findAlternatives().map(med => (
                  <div key={med.id} className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Lightbulb size={16} className="text-yellow-500" />
                      <span className="font-medium text-gray-800 dark:text-white">{med.name}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{med.uses}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">By {med.manufacturer}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">Select a medicine to find alternatives.</p>
            )}
          </div>
        )}

        {activeTab === 'symptoms' && (
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Find Medicine by Symptoms</h3>
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                placeholder="Enter symptoms (e.g., headache, fever, pain)"
                value={symptomInput}
                onChange={(e) => setSymptomInput(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
                onKeyPress={(e) => e.key === 'Enter' && searchBySymptoms()}
              />
              <button
                onClick={searchBySymptoms}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                Search
              </button>
            </div>
            
            {recommendations.length > 0 && (
              <div className="space-y-2">
                {recommendations.map(med => (
                  <div key={med.id} className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Activity size={16} className="text-green-500" />
                      <span className="font-medium text-gray-800 dark:text-white">{med.name}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{med.uses}</p>
                    <p className="text-sm text-green-600 dark:text-green-400">Match: {med.category}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'dosage' && (
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">AI Dosage Recommendation</h3>
            {selectedMedicine ? (
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Bot size={16} className="text-blue-500" />
                  <span className="font-medium text-blue-700 dark:text-blue-300">AI Analysis</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300">{getDosageRecommendation()}</p>
                <div className="mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">
                    <strong>Important:</strong> This is an AI-generated recommendation. Always consult with a healthcare professional before taking any medication.
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">Select a medicine to get AI dosage recommendations.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIFeatures;