export type CarStatus = 'AVAILABLE' | 'RENTED' | 'MAINTENANCE' | string;

export interface CarResponseDTO {
  id: number;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  dailyRate: number;
  status: CarStatus;
}

export interface CarRequestDTO {
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  dailyRate: number;
  status: CarStatus;
}