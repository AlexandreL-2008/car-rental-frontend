import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteCar, getCars } from '../../../services/api';
import type { CarResponseDTO } from '../types';
import { ErrorBanner } from '../../../components/ui/ErrorBanner';
import { LoadingState } from '../../../components/ui/LoadingState';
import StatusBadge from '../../../components/ui/StatusBadge';

export function CarListPage() {
  const [cars, setCars] = useState<CarResponseDTO[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function loadCars() {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getCars();
      setCars(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load cars');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadCars();
  }, []);

  async function handleDelete(id: number, label: string) {
    const confirmed = window.confirm(`Are you sure you want to delete ${label}?`);
    if (!confirmed) return;

    setError(null);
    setFeedback(null);
    try {
      await deleteCar(id);
      setCars((prev) => prev.filter((car) => car.id !== id));
      setFeedback(`Deleted ${label}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete car');
    }
  }

  return (
    <section>
      <div className="page-header">
        <h1>Cars</h1>
        <Link to="/cars/new" className="btn">
          + Add Car
        </Link>
      </div>

      {feedback && <div className="alert success">{feedback}</div>}
      {error && <ErrorBanner message={error} />}
      {isLoading && <LoadingState />}

      {!isLoading && !error && cars.length === 0 && (
        <p>No cars available yet. Click "+ Add Car" to create one.</p>
      )}

      {!isLoading && cars.length > 0 && (
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Car</th>
              <th>Year</th>
              <th>Plate</th>
              <th>Daily Rate</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car) => (
              <tr key={car.id}>
                <td>{car.id}</td>
                <td>
                  {car.make} {car.model}
                </td>
                <td>{car.year}</td>
                <td>{car.licensePlate}</td>
                <td>${car.dailyRate.toFixed(2)}</td>
                <td>
                  <StatusBadge status={car.status} />
                </td>
                <td className="actions">
                  <Link to={`/cars/${car.id}`}>Details</Link>
                  <Link to={`/cars/${car.id}/edit`}>Edit</Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(car.id, `${car.make} ${car.model}`)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default CarListPage;