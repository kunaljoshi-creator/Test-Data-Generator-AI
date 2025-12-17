import axios from 'axios';
import type { GenerateRequest, GenerateResponse } from '../types';

const API_URL = 'http://localhost:8000';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const generateTestCases = async (payload: GenerateRequest): Promise<GenerateResponse> => {
  try {
    const response = await api.post<GenerateResponse>('/generate', payload);
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};


