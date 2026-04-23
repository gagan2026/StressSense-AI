export interface StressData {
  heartRate: number;
  accelerometer: number;
  stressIndex: number;
  stressLevel: 'Low' | 'Medium' | 'High';
  timestamp: string;
}

export interface ModelMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  confusionMatrix: number[][];
}
