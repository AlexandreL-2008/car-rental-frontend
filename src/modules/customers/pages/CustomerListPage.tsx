import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteCustomer, getCustomers } from '../../../services/api';
import type { CustomerResponseDTO } from '../types';
import { ErrorBanner } from '../../../components/ui/ErrorBanner';
import { LoadingState } from '../../../components/ui/LoadingState';

export function CustomerListPage() {
  const [customers, setCustomers] = useState<CustomerResponseDTO[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function loadCustomers() {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getCustomers();
      setCustomers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load customers');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadCustomers();
  }, []);

  async function handleDelete(id: number, fullName: string) {
    const confirmed = window.confirm(`Are you sure you want to delete ${fullName}?`);
    if (!confirmed) return;

    setError(null);
    setFeedback(null);
    try {
      await deleteCustomer(id);
      setCustomers((prev) => prev.filter((customer) => customer.id !== id));
      setFeedback(`Deleted ${fullName}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete customer');
    }
  }

  return (
    <section>
      <div className="page-header">
        <h1>Customers</h1>
        <Link to="/customers/new" className="btn">
          + Add Customer
        </Link>
      </div>

      {feedback && <div className="alert success">{feedback}</div>}
      {error && <ErrorBanner message={error} />}
      {isLoading && <LoadingState />}

      {!isLoading && !error && customers.length === 0 && (
        <p>No customers available yet. Click "+ Add Customer" to create one.</p>
      )}

      {!isLoading && customers.length > 0 && (
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Driver License</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => {
              const fullName = `${customer.firstName} ${customer.lastName}`;
              return (
                <tr key={customer.id}>
                  <td>{customer.id}</td>
                  <td>{fullName}</td>
                  <td>{customer.email}</td>
                  <td>{customer.driverLicenseNumber}</td>
                  <td className="actions">
                    <Link to={`/customers/${customer.id}`}>Details</Link>
                    <Link to={`/customers/${customer.id}/edit`}>Edit</Link>
                    <button type="button" onClick={() => handleDelete(customer.id, fullName)}>
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default CustomerListPage;