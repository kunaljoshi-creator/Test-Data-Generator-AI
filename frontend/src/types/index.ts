export interface GenerateRequest {
  schema_input: string | object;
  requirement: string;
  count: number;
  type: 'VALID' | 'INVALID' | 'BOUNDARY' | 'SECURITY' | 'STRESS';
}

export interface TestCase {
  description?: string;
  data: any;
}

export interface GenerateResponse {
  test_mode: string;
  test_cases: TestCase[];
  summary?: string; // For streaming output
}

export const TEST_MODES = [
  { value: 'VALID', label: 'Valid Data' },
  { value: 'INVALID', label: 'Invalid / Negative' },
  { value: 'BOUNDARY', label: 'Boundary Testing' },
  { value: 'SECURITY', label: 'Security / Injection' },
  { value: 'STRESS', label: 'Stress / Performance' },
];
