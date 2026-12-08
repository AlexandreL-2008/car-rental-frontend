import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCars, getCustomers, getRentals } from '../../../services/api';
import type { CarResponseDTO } from '../../cars/types';
import type { CustomerResponseDTO } from '../../customers/types';
import type { RentalResponseDTO } from '../../rentals/types';
import { ErrorBanner } from '../../../components/ui/ErrorBanner';
import { LoadingState } from '../../../components/ui/LoadingState';

export function DashboardPage() {
  const [cars, setCars] = useState<CarResponseDTO[]>([]);
  const [customers, setCustomers] = useState<CustomerResponseDTO[]>([]);
  const [rentals, setRentals] = useState<RentalResponseDTO[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadSummary() {
      setIsLoading(true);
      setError(null);
      try {
        const [carsData, customersData, rentalsData] = await Promise.all([
          getCars(),
          getCustomers(),
          getRentals(),
        ]);
        setCars(carsData);
        setCustomers(customersData);
        setRentals(rentalsData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load dashboard data');
      } finally {
        setIsLoading(false);
      }
    }

    loadSummary();
  }, []);

  const availableCarsCount = cars.filter((car) => car.status === 'AVAILABLE').length;
  const activeRentalsCount = rentals.filter((rental) => rental.status === 'ACTIVE').length;

  return (
    <section>
      <div className="page-header">
        <h1>Car Rental System Dashboard</h1>
      </div>

      {isLoading && <LoadingState />}
      {error && <ErrorBanner message={error} />}

      {!isLoading && !error && (
        <>
          <div className="dashboard-grid">
            <div className="card">
              <h2>Total Cars</h2>
              <p>
                {cars.length} ({availableCarsCount} available)
              </p>
              <Link to="/cars">Manage Cars</Link>
            </div>

            <div className="card">
              <h2>Total Customers</h2>
              <p>{customers.length}</p>
              <Link to="/customers">Manage Customers</Link>
            </div>

            <div className="card">
              <h2>Total Rentals</h2>
              <p>
                {rentals.length} ({activeRentalsCount} active)
              </p>
              <Link to="/rentals">Manage Rentals</Link>
            </div>
          </div>

          <div className="actions">
            <Link to="/cars/new" className="btn">
              + Add Car
            </Link>
            <Link to="/customers/new" className="btn">
              + Add Customer
            </Link>
            <Link to="/rentals/new" className="btn">
              + New Rental
            </Link>
          </div>
        </>
      )}
    </section>
  );
}

export default DashboardPage;