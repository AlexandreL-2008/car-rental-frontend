import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  createRental,
  getCars,
  getCustomers,
  getRentalById,
  updateRental,
} from '../../../services/api';
import type { RentalRequestDTO, RentalStatus } from '../types';
import type { CustomerResponseDTO } from '../../customers/types';
import type { CarResponseDTO } from '../../cars/types';
import { ErrorBanner } from '../../../components/ui/ErrorBanner';
import { LoadingState } from '../../../components/ui/LoadingState';

export function RentalFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  const rentalId = Number(id);

  const [customers, setCustomers] = useState<CustomerResponseDTO[]>([]);
  const [cars, setCars] = useState<CarResponseDTO[]>([]);

  const [customerId, setCustomerId] = useState<number>(0);
  const [carId, setCarId] = useState<number>(0);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [totalCost, setTotalCost] = useState<number>(0);
  const [totalCostInput, setTotalCostInput] = useState<string>('0');
  const [status, setStatus] = useState<RentalStatus>('ACTIVE');

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadFormData() {
      setIsLoading(true);
      setError(null);
      try {
        const [customerList, carList] = await Promise.all([getCustomers(), getCars()]);
        setCustomers(customerList);
        setCars(carList);

        if (!isEditing) {
          if (customerList.length > 0) setCustomerId(customerList[0].id);
          if (carList.length > 0) setCarId(carList[0].id);
        } else if (!Number.isNaN(rentalId)) {
          const existing = await getRentalById(rentalId);
          setCustomerId(existing.customerId);
          setCarId(existing.carId);
          setStartDate(String(existing.startDate).slice(0, 10));
          setEndDate(String(existing.endDate).slice(0, 10));
          setTotalCost(existing.totalCost);
          setTotalCostInput(String(existing.totalCost));
          setStatus(existing.status);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load form options');
      } finally {
        setIsLoading(false);
      }
    }

    loadFormData();
  }, [isEditing, rentalId]);

  function handleTotalCostChange(rawValue: string) {
    if (!/^\d*\.?\d*$/.test(rawValue)) {
      return;
    }

    setTotalCostInput(rawValue);
    if (rawValue === '' || rawValue === '.') {
      setTotalCost(0);
    } else {
      const parsed = Number(rawValue);
      setTotalCost(Number.isNaN(parsed) ? 0 : parsed);
    }
  }

  function handleTotalCostBlur() {
    if (totalCostInput.trim() === '' || totalCostInput === '.') {
      setTotalCostInput('0');
      setTotalCost(0);
    } else {
      const parsed = Number(totalCostInput);
      const normalized = Number.isNaN(parsed) ? 0 : parsed;
      setTotalCost(normalized);
      setTotalCostInput(String(normalized));
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!customerId || !carId) {
      setError('Please select both a customer and a car.');
      return;
    }
    if (!startDate || !endDate) {
      setError('Start date and end date are required.');
      return;
    }
    if (endDate < startDate) {
      setError('End date cannot be earlier than start date.');
      return;
    }

    const finalCost =
      totalCostInput.trim() === '' || totalCostInput === '.' ? 0 : Number(totalCostInput) || 0;

    const payload: RentalRequestDTO = {
      customerId,
      carId,
      startDate,
      endDate,
      totalCost: finalCost,
      status,
    };

    setIsSubmitting(true);
    try {
      const response = isEditing
        ? await updateRental(rentalId, payload)
        : await createRental(payload);
      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }
      navigate('/rentals');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save rental');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) return <LoadingState />;

  return (
    <section>
      <div className="page-header">
        <h1>{isEditing ? 'Edit Rental' : 'New Rental'}</h1>
        <Link to="/rentals">Cancel</Link>
      </div>

      {error && <ErrorBanner message={error} />}

      <form onSubmit={handleSubmit} className="form-card">
        <label>
          Customer
          <select value={customerId} onChange={(e) => setCustomerId(Number(e.target.value))}>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.firstName} {c.lastName} (#{c.id})
              </option>
            ))}
          </select>
        </label>

        <label>
          Car
          <select value={carId} onChange={(e) => setCarId(Number(e.target.value))}>
            {cars.map((car) => (
              <option key={car.id} value={car.id}>
                {car.make} {car.model} — {car.licensePlate} (#{car.id})
              </option>
            ))}
          </select>
        </label>

        <label>
          Start Date
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </label>

        <label>
          End Date
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        </label>

        <label>
          Total Cost ($)
          <input
            type="text"
            inputMode="decimal"
            value={totalCostInput}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => handleTotalCostChange(e.target.value)}
            onBlur={handleTotalCostBlur}
          />
        </label>

        <label>
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value as RentalStatus)}>
            <option value="ACTIVE">ACTIVE</option>
            <option value="COMPLETED">COMPLETED</option>
            <option value="CANCELLED">CANCELLED</option>
          </select>
        </label>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : isEditing ? 'Update Rental' : 'Create Rental'}
        </button>
      </form>
    </section>
  );
}

export default RentalFormPage;