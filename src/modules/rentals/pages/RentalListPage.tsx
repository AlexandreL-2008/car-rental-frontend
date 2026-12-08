import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteRental, getRentals } from '../../../services/api';
import type { RentalResponseDTO } from '../types';
import { ErrorBanner } from '../../../components/ui/ErrorBanner';
import { LoadingState } from '../../../components/ui/LoadingState';
import StatusBadge from '../../../components/ui/StatusBadge';
import { formatDate } from '../../../utils/date';

export function RentalListPage() {
  const [rentals, setRentals] = useState<RentalResponseDTO[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function loadRentals() {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getRentals();
      setRentals(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load rentals');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadRentals();
  }, []);

  async function handleDelete(id: number) {
    const confirmed = window.confirm(`Are you sure you want to delete Rental #${id}?`);
    if (!confirmed) return;

    setError(null);
    setFeedback(null);
    try {
      await deleteRental(id);
      setRentals((prev) => prev.filter((rental) => rental.id !== id));
      setFeedback(`Deleted Rental #${id}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete rental');
    }
  }

  return (
    <section>
      <div className="page-header">
        <h1>Rentals</h1>
        <Link to="/rentals/new" className="btn">
          + New Rental
        </Link>
      </div>

      {feedback && <div className="alert success">{feedback}</div>}
      {error && <ErrorBanner message={error} />}
      {isLoading && <LoadingState />}

      {!isLoading && !error && rentals.length === 0 && (
        <p>No rentals found. Click "+ New Rental" to create one.</p>
      )}

      {!isLoading && rentals.length > 0 && (
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Car</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Total Cost</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rentals.map((rental) => (
              <tr key={rental.id}>
                <td>{rental.id}</td>
                <td>
                  <Link to={`/customers/${rental.customerId}`}>Customer #{rental.customerId}</Link>
                </td>
                <td>
                  <Link to={`/cars/${rental.carId}`}>Car #{rental.carId}</Link>
                </td>
                <td>{formatDate(rental.startDate)}</td>
                <td>{formatDate(rental.endDate)}</td>
                <td>${rental.totalCost.toFixed(2)}</td>
                <td>
                  <StatusBadge status={rental.status} />
                </td>
                <td className="actions">
                  <Link to={`/rentals/${rental.id}`}>Details</Link>
                  <Link to={`/rentals/${rental.id}/edit`}>Edit</Link>
                  <button type="button" onClick={() => handleDelete(rental.id)}>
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

export default RentalListPage;