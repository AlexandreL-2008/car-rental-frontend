import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteRental, getCarById, getCustomerById, getRentalById } from '../../../services/api';
import type { RentalResponseDTO } from '../types';
import type { CustomerResponseDTO } from '../../customers/types';
import type { CarResponseDTO } from '../../cars/types';
import { ErrorBanner } from '../../../components/ui/ErrorBanner';
import { LoadingState } from '../../../components/ui/LoadingState';
import StatusBadge from '../../../components/ui/StatusBadge';
import { formatDate } from '../../../utils/date';

export function RentalDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const rentalId = Number(id);

  const [rental, setRental] = useState<RentalResponseDTO | null>(null);
  const [customer, setCustomer] = useState<CustomerResponseDTO | null>(null);
  const [car, setCar] = useState<CarResponseDTO | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDetails() {
      if (!rentalId || Number.isNaN(rentalId)) {
        setError('Invalid rental ID.');
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);
      try {
        const rentalData = await getRentalById(rentalId);
        setRental(rentalData);

        const [customerData, carData] = await Promise.all([
          getCustomerById(rentalData.customerId).catch(() => null),
          getCarById(rentalData.carId).catch(() => null),
        ]);
        setCustomer(customerData);
        setCar(carData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load rental details');
      } finally {
        setIsLoading(false);
      }
    }

    loadDetails();
  }, [rentalId]);

  async function handleDelete() {
    if (!rental) return;
    const confirmed = window.confirm(`Delete Rental #${rental.id}?`);
    if (!confirmed) return;

    try {
      await deleteRental(rental.id);
      navigate('/rentals');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete rental');
    }
  }

  return (
    <section>
      <div className="page-header">
        <h1>Rental Details</h1>
        <Link to="/rentals">Back to Rentals</Link>
      </div>

      {isLoading && <LoadingState />}
      {error && <ErrorBanner message={error} />}

      {!isLoading && rental && (
        <div className="card">
          <h2>
            Rental #{rental.id} <StatusBadge status={rental.status} />
          </h2>
          <p>
            <strong>Customer:</strong>{' '}
            <Link to={`/customers/${rental.customerId}`}>
              {customer ? `${customer.firstName} ${customer.lastName}` : `Customer #${rental.customerId}`}
            </Link>
          </p>
          <p>
            <strong>Car:</strong>{' '}
            <Link to={`/cars/${rental.carId}`}>
              {car ? `${car.make} ${car.model} (${car.licensePlate})` : `Car #${rental.carId}`}
            </Link>
          </p>
          <p>
            <strong>Start Date:</strong> {formatDate(rental.startDate)}
          </p>
          <p>
            <strong>End Date:</strong> {formatDate(rental.endDate)}
          </p>
          <p>
            <strong>Total Cost:</strong> ${rental.totalCost.toFixed(2)}
          </p>

          <div className="actions">
            <Link to={`/rentals/${rental.id}/edit`}>Edit Rental</Link>
            <button type="button" onClick={handleDelete}>
              Delete Rental
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default RentalDetailPage;