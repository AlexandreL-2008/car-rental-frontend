import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createCustomer, getCustomerById, updateCustomer } from '../../../services/api';
import type { CustomerRequestDTO } from '../types';
import { ErrorBanner } from '../../../components/ui/ErrorBanner';
import { LoadingState } from '../../../components/ui/LoadingState';

export function CustomerFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  const customerId = Number(id);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [driverLicenseNumber, setDriverLicenseNumber] = useState('');

  const [isLoading, setIsLoading] = useState(isEditing);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadExistingCustomer() {
      if (!isEditing || Number.isNaN(customerId)) return;
      setIsLoading(true);
      setError(null);
      try {
        const customer = await getCustomerById(customerId);
        setFirstName(customer.firstName);
        setLastName(customer.lastName);
        setEmail(customer.email);
        setDriverLicenseNumber(customer.driverLicenseNumber);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load customer');
      } finally {
        setIsLoading(false);
      }
    }

    loadExistingCustomer();
  }, [customerId, isEditing]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !driverLicenseNumber.trim()) {
      setError('All customer fields are required.');
      return;
    }

    const payload: CustomerRequestDTO = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      driverLicenseNumber: driverLicenseNumber.trim(),
    };

    setIsSubmitting(true);
    try {
      const response = isEditing
        ? await updateCustomer(customerId, payload)
        : await createCustomer(payload);
      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }
      navigate('/customers');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save customer');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) return <LoadingState />;

  return (
    <section>
      <div className="page-header">
        <h1>{isEditing ? 'Edit Customer' : 'Add Customer'}</h1>
        <Link to="/customers">Cancel</Link>
      </div>

      {error && <ErrorBanner message={error} />}

      <form onSubmit={handleSubmit} className="form-card">
        <label>
          First Name
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Alex"
          />
        </label>

        <label>
          Last Name
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Tremblay"
          />
        </label>

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@example.com"
          />
        </label>

        <label>
          Driver License Number
          <input
            type="text"
            value={driverLicenseNumber}
            onChange={(e) => setDriverLicenseNumber(e.target.value)}
            placeholder="T1234-567890-01"
          />
        </label>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : isEditing ? 'Update Customer' : 'Create Customer'}
        </button>
      </form>
    </section>
  );
}

export default CustomerFormPage;