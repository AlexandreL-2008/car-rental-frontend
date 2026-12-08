import { BASE_URL, getData, postData, putData, deleteData } from './http';
import type { CarRequestDTO, CarResponseDTO } from '../modules/cars/types';
import type { CustomerRequestDTO, CustomerResponseDTO } from '../modules/customers/types';
import type { RentalRequestDTO, RentalResponseDTO } from '../modules/rentals/types';

const CARS_URL = `${BASE_URL}/api/v1/cars`;
const CUSTOMERS_URL = `${BASE_URL}/api/v1/customers`;
const RENTALS_URL = `${BASE_URL}/api/v1/rentals`;

// Cars
export const getCars = () => getData<CarResponseDTO[]>(CARS_URL);
export const getCarById = (id: number) => getData<CarResponseDTO>(`${CARS_URL}/${id}`);
export const createCar = (data: CarRequestDTO) => postData(CARS_URL, data);
export const updateCar = (id: number, data: CarRequestDTO) => putData(CARS_URL, id, data);
export const deleteCar = (id: number) => deleteData(CARS_URL, id);

// Customers
export const getCustomers = () => getData<CustomerResponseDTO[]>(CUSTOMERS_URL);
export const getCustomerById = (id: number) => getData<CustomerResponseDTO>(`${CUSTOMERS_URL}/${id}`);
export const createCustomer = (data: CustomerRequestDTO) => postData(CUSTOMERS_URL, data);
export const updateCustomer = (id: number, data: CustomerRequestDTO) => putData(CUSTOMERS_URL, id, data);
export const deleteCustomer = (id: number) => deleteData(CUSTOMERS_URL, id);

// Rentals
export const getRentals = () => getData<RentalResponseDTO[]>(RENTALS_URL);
export const getRentalById = (id: number) => getData<RentalResponseDTO>(`${RENTALS_URL}/${id}`);
export const createRental = (data: RentalRequestDTO) => postData(RENTALS_URL, data);
export const updateRental = (id: number, data: RentalRequestDTO) => putData(RENTALS_URL, id, data);
export const deleteRental = (id: number) => deleteData(RENTALS_URL, id);