export interface ProvinceData {
  id: string;
  name: string;
  island: string;
  rainfall: number; // in mm/year
  rainyDays: number; // days per year
  description: string;
  climateType: string; // e.g. "Am (Monsun Tropis)", "Af (Hutan Hujan Tropis)", "Aw (Sabana Tropis)"
  capital: string;
  coords: { x: number; y: number }; // Coordinates relative on Indonesian SVG map (0-100 scale)
  peakRainyMonths: string[];
}

export interface MonthlyRainfall {
  month: string;
  rainfall: number; // in mm
  season: 'hujan' | 'kemarau' | 'pancaroba';
}

export interface CropConfig {
  id: string;
  name: string;
  waterDemand: 'Sangat Tinggi' | 'Tinggi' | 'Sedang' | 'Rendah';
  minRainfallMm: number; // minimum mm per month preferred
  maxRainfallMm: number; // maximum mm per month preferred
  description: string;
  recommendation: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: Date;
}
