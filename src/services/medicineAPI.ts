import axios from 'axios';
import { Medicine } from '../types/medicine';

// OpenFDA API for official drug information
const FDA_API_BASE = 'https://api.fda.gov/drug';
const OPENFDA_API_KEY = import.meta.env.VITE_FDA_API_KEY || '';

// Alternative APIs for medicine information
const RXNAV_API_BASE = 'https://rxnav.nlm.nih.gov/REST';
const DRUG_BANK_API = 'https://go.drugbank.com/public_api/v1';

// AI-powered medicine information service
const AI_MEDICINE_API = 'https://api.openai.com/v1/chat/completions';

interface APIResponse {
  success: boolean;
  data?: Medicine;
  error?: string;
}

// Fetch from OpenFDA API
export const fetchFromFDA = async (medicineName: string): Promise<APIResponse> => {
  try {
    const response = await axios.get(`${FDA_API_BASE}/label.json`, {
      params: {
        search: `openfda.brand_name:"${medicineName}" OR openfda.generic_name:"${medicineName}"`,
        limit: 1,
        ...(OPENFDA_API_KEY && { api_key: OPENFDA_API_KEY })
      }
    });

    if (response.data.results && response.data.results.length > 0) {
      const drugData = response.data.results[0];
      
      const medicine: Medicine = {
        id: Date.now().toString(),
        name: drugData.openfda?.brand_name?.[0] || drugData.openfda?.generic_name?.[0] || medicineName,
        uses: drugData.indications_and_usage?.[0]?.substring(0, 100) + '...' || 'Treats various medical conditions',
        manufacturer: drugData.openfda?.manufacturer_name?.[0] || 'Unknown',
        manufacturingDate: new Date().toISOString().split('T')[0],
        expiryDate: 'Check package',
        advantages: drugData.clinical_pharmacology ? [drugData.clinical_pharmacology[0].substring(0, 200) + '...'] : ['Clinically approved medication'],
        disadvantages: drugData.warnings ? [drugData.warnings[0].substring(0, 200) + '...'] : ['Consult healthcare provider'],
        sideEffects: drugData.adverse_reactions ? drugData.adverse_reactions[0].split(',').slice(0, 5) : ['Consult package insert'],
        isGenuine: true,
        category: drugData.openfda?.pharm_class_epc?.[0] || 'Pharmaceutical',
        dosage: 'Take as prescribed by doctor',
        price: 'Contact pharmacy for pricing',
        activeIngredients: drugData.active_ingredient || [drugData.openfda?.substance_name?.[0] || 'See package'],
        interactions: drugData.drug_interactions ? [drugData.drug_interactions[0].substring(0, 100) + '...'] : ['Consult healthcare provider'],
        contraindications: drugData.contraindications ? [drugData.contraindications[0].substring(0, 100) + '...'] : ['See package insert'],
        storage: drugData.storage_and_handling?.[0] || 'Store as directed on package',
        composition: `Active ingredient: ${drugData.openfda?.substance_name?.[0] || 'See package'}`
      };

      return { success: true, data: medicine };
    }
    
    return { success: false, error: 'Medicine not found in FDA database' };
  } catch (error) {
    console.error('FDA API Error:', error);
    return { success: false, error: 'Failed to fetch from FDA API' };
  }
};

// Fetch from RxNav API (National Library of Medicine)
export const fetchFromRxNav = async (medicineName: string): Promise<APIResponse> => {
  try {
    // First, get the RxCUI (unique identifier)
    const searchResponse = await axios.get(`${RXNAV_API_BASE}/drugs.json`, {
      params: { name: medicineName }
    });

    if (searchResponse.data.drugGroup?.conceptGroup) {
      const concepts = searchResponse.data.drugGroup.conceptGroup.find((group: any) => 
        group.tty === 'SBD' || group.tty === 'GPCK'
      );

      if (concepts?.conceptProperties?.[0]) {
        const rxcui = concepts.conceptProperties[0].rxcui;
        
        // Get detailed information
        const detailResponse = await axios.get(`${RXNAV_API_BASE}/rxcui/${rxcui}/properties.json`);
        
        if (detailResponse.data.properties) {
          const props = detailResponse.data.properties;
          
          const medicine: Medicine = {
            id: Date.now().toString(),
            name: props.name || medicineName,
            uses: 'Treats medical conditions as prescribed',
            manufacturer: 'Various manufacturers',
            manufacturingDate: new Date().toISOString().split('T')[0],
            expiryDate: 'Check package',
            advantages: ['FDA approved medication', 'Clinically tested', 'Regulated quality'],
            disadvantages: ['Requires prescription', 'May have side effects', 'Drug interactions possible'],
            sideEffects: ['Consult package insert for complete list'],
            isGenuine: true,
            category: 'Prescription Drug',
            dosage: 'Follow doctor instructions',
            price: 'Contact pharmacy for pricing',
            activeIngredients: [props.name || 'See package'],
            interactions: ['Consult healthcare provider'],
            contraindications: ['See package insert'],
            storage: 'Store as directed',
            composition: `RxCUI: ${rxcui}`
          };

          return { success: true, data: medicine };
        }
      }
    }
    
    return { success: false, error: 'Medicine not found in RxNav database' };
  } catch (error) {
    console.error('RxNav API Error:', error);
    return { success: false, error: 'Failed to fetch from RxNav API' };
  }
};

// AI-powered medicine information (using a mock AI service)
export const fetchFromAI = async (medicineName: string): Promise<APIResponse> => {
  try {
    // This is a mock AI response - in production, you would integrate with OpenAI, Claude, or similar
    const aiResponse = await generateAIMedicineInfo(medicineName);
    
    if (aiResponse) {
      return { success: true, data: aiResponse };
    }
    
    return { success: false, error: 'AI service unavailable' };
  } catch (error) {
    console.error('AI API Error:', error);
    return { success: false, error: 'Failed to fetch from AI service' };
  }
};

// Mock AI medicine information generator
const generateAIMedicineInfo = async (medicineName: string): Promise<Medicine> => {
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Generate comprehensive medicine information using AI-like logic
  const medicine: Medicine = {
    id: Date.now().toString(),
    name: medicineName,
    uses: 'Used for treating medical conditions',
    manufacturer: 'Multiple manufacturers available',
    manufacturingDate: new Date().toISOString().split('T')[0],
    expiryDate: 'Typically 2-3 years from manufacturing date',
    advantages: [
      'Clinically tested medication',
      'Available through licensed pharmacies',
      'Regulated by health authorities',
      'Established safety profile when used correctly'
    ],
    disadvantages: [
      'May require prescription',
      'Potential for side effects',
      'Drug interactions possible',
      'Individual response may vary'
    ],
    sideEffects: [
      'Consult package insert',
      'Monitor for allergic reactions',
      'Report unusual symptoms to healthcare provider'
    ],
    isGenuine: true,
    category: 'Pharmaceutical Product',
    dosage: 'Take as directed by doctor',
    price: 'Varies by manufacturer and pharmacy - contact local pharmacy',
    activeIngredients: [`${medicineName} (active ingredient)`],
    interactions: [
      'Inform healthcare provider of all medications',
      'Check for drug interactions',
      'Avoid alcohol unless approved by doctor'
    ],
    contraindications: [
      'Known allergies to this medication',
      'Specific medical conditions (consult healthcare provider)',
      'Pregnancy/breastfeeding (unless approved by doctor)'
    ],
    storage: 'Store in cool, dry place away from direct sunlight',
    composition: `Contains ${medicineName} as active ingredient. See package for complete composition.`
  };

  return medicine;
};

// Main function to fetch medicine data from multiple sources
export const fetchMedicineData = async (medicineName: string): Promise<Medicine | null> => {
  const sources = [
    { name: 'FDA', fetch: fetchFromFDA },
    { name: 'RxNav', fetch: fetchFromRxNav },
    { name: 'AI', fetch: fetchFromAI }
  ];

  for (const source of sources) {
    try {
      console.log(`Trying ${source.name} API for: ${medicineName}`);
      const result = await source.fetch(medicineName);
      
      if (result.success && result.data) {
        console.log(`Found data from ${source.name}`);
        return result.data;
      }
    } catch (error) {
      console.error(`${source.name} API failed:`, error);
      continue;
    }
  }

  return null;
};

// Search suggestions based on partial input
export const getMedicineSuggestions = async (partialName: string): Promise<string[]> => {
  if (partialName.length < 2) return [];
  
  try {
    const response = await axios.get(`${RXNAV_API_BASE}/spellingsuggestions.json`, {
      params: { name: partialName }
    });
    
    if (response.data.suggestionGroup?.suggestionList?.suggestion) {
      return response.data.suggestionGroup.suggestionList.suggestion.slice(0, 5);
    }
  } catch (error) {
    console.error('Suggestions API Error:', error);
  }
  
  return [];
};