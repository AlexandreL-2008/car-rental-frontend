import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteCustomer, getCustomerById, getRentals } from '../../../services/api';
import type { CustomerResponseDTO } from '../types';
import type { RentalResponseDTO } from '../../rentals/types';
import { ErrorBanner } from '../../../components/ui/ErrorBanner';
import { LoadingState } from '../../../components/ui/LoadingState';
import StatusBadge from '../../../components/ui/StatusBadge';
import { formatDate } from '../../../utils/date';

export function CustomerDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const customerId = Number(id);

  const [customer, setCustomer] = useState<CustomerResponseDTO | null>(null);
  const [customerRentals, setCustomerRentals] = useState<RentalResponseDTO[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDetails() {
      if (!customerId || Number.isNaN(customerId)) {
        setError('Invalid customer ID.');
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);
      try {
        const [customerData, allRentals] = await Promise.all([
          getCustomerById(customerId),
          getRentals(),
        ]);
        setCustomer(customerData);
        setCustomerRentals(allRentals.filter((rental) => rental.customerId === customerId));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load customer details');
      } finally {
        setIsLoading(false);
      }
    }

    loadDetails();
  }, [customerId]);

  async function handleDelete() {
    if (!customer) return;
    const fullName = `${customer.firstName} ${customer.lastName}`;
    const confirmed = window.confirm(`Delete ${fullName}?`);
    if (!confirmed) return;

    try {
      await deleteCustomer(customer.id);
      navigate('/customers');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete customer');
    }
  }

  return (
    <section>
      <div className="page-header">
        <h1>Customer Details</h1>
        <Link to="/customers">Back to Customers</Link>
      </div>

      {isLoading && <LoadingState />}
      {error && <ErrorBanner message={error} />}

      {!isLoading && customer && (
        <div className="card">
          <h2>
            {customer.firstName} {customer.lastName}
          </h2>
          <p>
            <strong>ID:</strong> {customer.id}
          </p>
          <p>
            <strong>Email:</strong> {customer.email}
          </p>
          <p>
            <strong>Driver License:</strong> {customer.driverLicenseNumber}
          </p>

          <div className="actions">
            <Link to={`/customers/${customer.id}/edit`}>Edit Customer</Link>
            <button type="button" onClick={handleDelete}>
              Delete Customer
            </button>
          </div>

          <h3>Rentals for this Customer</h3>
          {customerRentals.length === 0 ? (
            <p>No rentals found for this customer.</p>
          ) : (
            <ul>
              {customerRentals.map((rental) => (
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

export default CustomerDetailPage;