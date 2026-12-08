import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteCar, getCarById, getRentals } from '../../../services/api';
import type { CarResponseDTO } from '../types';
import type { RentalResponseDTO } from '../../rentals/types';
import { ErrorBanner } from '../../../components/ui/ErrorBanner';
import { LoadingState } from '../../../components/ui/LoadingState';
import StatusBadge from '../../../components/ui/StatusBadge';
import { formatDate } from '../../../utils/date';

export function CarDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const carId = Number(id);

  const [car, setCar] = useState<CarResponseDTO | null>(null);
  const [carRentals, setCarRentals] = useState<RentalResponseDTO[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDetails() {
      if (!carId || Number.isNaN(carId)) {
        setError('Invalid car ID.');
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);
      try {
        const [carData, allRentals] = await Promise.all([getCarById(carId), getRentals()]);
        setCar(carData);
        setCarRentals(allRentals.filter((rental) => rental.carId === carId));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load car details');
      } finally {
        setIsLoading(false);
      }
    }

    loadDetails();
  }, [carId]);

  async function handleDelete() {
    if (!car) return;
    const confirmed = window.confirm(`Delete ${car.make} ${car.model}?`);
    if (!confirmed) return;

    try {
      await deleteCar(car.id);
      navigate('/cars');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete car');
    }
  }

  return (
    <section>
      <div className="page-header">
        <h1>Car Details</h1>
        <Link to="/cars">Back to Cars</Link>
      </div>

      {isLoading && <LoadingState />}
      {error && <ErrorBanner message={error} />}

      {!isLoading && car && (
        <div className="card">
          <h2>
            {car.make} {car.model} <StatusBadge status={car.status} />
          </h2>
          <p>
            <strong>ID:</strong> {car.id}
          </p>
          <p>
            <strong>Year:</strong> {car.year}
          </p>
          <p>
            <strong>License Plate:</strong> {car.licensePlate}
          </p>
          <p>
            <strong>Daily Rate:</strong> ${car.dailyRate.toFixed(2)}
          </p>

          <div className="actions">
            <Link to={`/cars/${car.id}/edit`}>Edit Car</Link>
            <button type="button" onClick={handleDelete}>
              Delete Car
            </button>
          </div>

          <h3>Rentals for this Car</h3>
          {carRentals.length === 0 ? (
            <p>No rentals found for this car.</p>
          ) : (
            <ul>
              {carRentals.map((rental) => (
                <li key={rental.id}>
                  <Link to={`/rentals/${rental.id}`}>
                    Rental #{rental.id} ({formatDate(rental.startDate)} - {formatDate(rental.endDate)})
                  </Link>{' '}
                  — <StatusBadge status={rental.status} />
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}

export default CarDetailPage;