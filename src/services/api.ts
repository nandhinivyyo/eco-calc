const API_BASE_URL = 'http://localhost:8080/api';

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
    const error = await response.text();
    throw new Error(error || 'Registration failed');
  }

  return response.text(); // Returns the generated userId
};

export const validateUser = async (userId: string): Promise<boolean> => {
  const response = await fetch(`${API_BASE_URL}/users/exists/${userId}`);
  return response.ok && (await response.json());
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
    const error = await response.text();
    throw new Error(error || 'Calculation failed');
  }

  return response.json();
};

export const getRankings = async (): Promise<RankingResponse[]> => {
  const response = await fetch(`${API_BASE_URL}/carbon/rankings`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch rankings');
  }

  return response.json();
};

export const getStatistics = async (): Promise<StatisticsResponse> => {
  const response = await fetch(`${API_BASE_URL}/carbon/statistics`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch statistics');
  }

  return response.json();
};