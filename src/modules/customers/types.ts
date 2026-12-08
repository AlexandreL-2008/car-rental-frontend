export interface CustomerResponseDTO {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  driverLicenseNumber: string;
}

export interface CustomerRequestDTO {
  firstName: string;
  lastName: string;
  email: string;
  driverLicenseNumber: string;
}