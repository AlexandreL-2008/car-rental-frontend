export type RentalStatus = 'ACTIVE' | 'COMPLETED' | 'CANCELLED' | string;

export type DateValue = string | number[];

export interface RentalResponseDTO {
  id: number;
  customerId: number;
  carId: number;
  startDate: DateValue;
  endDate: DateValue;
  totalCost: number;
  status: RentalStatus;
}

export interface RentalRequestDTO {
  customerId: number;
  carId: number;
  startDate: string;
  endDate: string;
  totalCost?: number;
  status?: RentalStatus;
}