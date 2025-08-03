const API_BASE_URL = 'http://localhost:8082/api';

export interface UserRegistrationRequest {
  name: string;
  email: string;
  age: number;
  institute: string;
  department: string;
  year: string;
}

export interface CarbonCalculationRequest {
  userId: string;
  carMiles: number;
  carType: string;
  publicTransportHours: number;
  flightsPerYear: number;
  electricityBill: number;
  heatingType: string;
  homeSize: string;
  dietType: string;
  shoppingFrequency: string;
  recyclingFrequency: string;
}

export interface RankingResponse {
  rank: number;
  userId: string;
  name: string;
  institute: string;
  department: string;
  year: string;
  age: number;
  totalEmissions: number;
}

export interface StatisticsResponse {
  averageEmissions: number;
  bestPerformance: number;
  totalUsers: number;
}

export interface CarbonCalculationResponse {
  totalEmissions: number;
  transportEmissions: number;
  energyEmissions: number;
  lifestyleEmissions: number;
  impactLevel: string;
  userId: string;
}

// User API
export const registerUser = async (userData: UserRegistrationRequest): Promise<string> => {
  const response = await fetch(`${API_BASE_URL}/users/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Registration failed');
  }

  const data = await response.json();
  return data.userId; // Returns the generated userId
};

export const validateUser = async (userId: string): Promise<boolean> => {
  const response = await fetch(`${API_BASE_URL}/users/check/${userId}`);
  if (!response.ok) return false;
  const data = await response.json();
  return data.exists;
};

// Carbon Footprint API
export const calculateCarbonFootprint = async (data: CarbonCalculationRequest): Promise<CarbonCalculationResponse> => {
  const response = await fetch(`${API_BASE_URL}/carbon/calculate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Calculation failed');
  }

  const result = await response.json();
  return result.data; // Extract data from the wrapped response
};

export const getRankings = async (): Promise<RankingResponse[]> => {
  const response = await fetch(`${API_BASE_URL}/carbon/rankings`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch rankings');
  }

  const result = await response.json();
  return result.data; // Extract data from the wrapped response
};

export const getStatistics = async (): Promise<StatisticsResponse> => {
  const response = await fetch(`${API_BASE_URL}/carbon/statistics`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch statistics');
  }

  const result = await response.json();
  return result.data; // Extract data from the wrapped response
};