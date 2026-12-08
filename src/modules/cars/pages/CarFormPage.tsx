import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createCar, getCarById, updateCar } from '../../../services/api';
import type { CarRequestDTO, CarStatus } from '../types';
import { ErrorBanner } from '../../../components/ui/ErrorBanner';
import { LoadingState } from '../../../components/ui/LoadingState';

export function CarFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  const carId = Number(id);

  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState(2024);
  const [licensePlate, setLicensePlate] = useState('');
  const [dailyRate, setDailyRate] = useState<number>(0);
  const [dailyRateInput, setDailyRateInput] = useState<string>('0');
  const [status, setStatus] = useState<CarStatus>('AVAILABLE');

  const [isLoading, setIsLoading] = useState(isEditing);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadExistingCar() {
      if (!isEditing || Number.isNaN(carId)) return;
      setIsLoading(true);
      setError(null);
      try {
        const car = await getCarById(carId);
        setMake(car.make);
        setModel(car.model);
        setYear(car.year);
        setLicensePlate(car.licensePlate);
        setDailyRate(car.dailyRate);
        setDailyRateInput(String(car.dailyRate));
        setStatus(car.status);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load car');
      } finally {
        setIsLoading(false);
      }
    }

    loadExistingCar();
  }, [carId, isEditing]);

  function handleDailyRateChange(rawValue: string) {
    if (!/^\d*\.?\d*$/.test(rawValue)) {
      return;
    }

    setDailyRateInput(rawValue);
    if (rawValue === '' || rawValue === '.') {
      setDailyRate(0);
    } else {
      const parsed = Number(rawValue);
      setDailyRate(Number.isNaN(parsed) ? 0 : parsed);
    }
  }

  function handleDailyRateBlur() {
    if (dailyRateInput.trim() === '' || dailyRateInput === '.') {
      setDailyRateInput('0');
      setDailyRate(0);
    } else {
      const parsed = Number(dailyRateInput);
      const normalized = Number.isNaN(parsed) ? 0 : parsed;
      setDailyRate(normalized);
      setDailyRateInput(String(normalized));
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!make.trim() || !model.trim() || !licensePlate.trim()) {
      setError('Make, model, and license plate are required.');
      return;
    }
    if (year < 1900 || year > 2100) {
      setError('Please enter a valid model year.');
      return;
    }

    const finalDailyRate =
      dailyRateInput.trim() === '' || dailyRateInput === '.'
        ? 0
        : Number(dailyRateInput) || 0;

    if (finalDailyRate <= 0) {
      setError('Daily rate must be greater than 0.');
      return;
    }

    const payload: CarRequestDTO = {
      make: make.trim(),
      model: model.trim(),
      year,
      licensePlate: licensePlate.trim(),
      dailyRate: finalDailyRate,
      status,
    };

    setIsSubmitting(true);
    try {
      const response = isEditing ? await updateCar(carId, payload) : await createCar(payload);
      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }
      navigate('/cars');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save car');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) return <LoadingState />;

  return (
    <section>
      <div className="page-header">
        <h1>{isEditing ? 'Edit Car' : 'Add Car'}</h1>
        <Link to="/cars">Cancel</Link>
      </div>

      {error && <ErrorBanner message={error} />}

      <form onSubmit={handleSubmit} className="form-card">
        <label>
          Make
          <input
            type="text"
            value={make}
            onChange={(e) => setMake(e.target.value)}
            placeholder="Toyota"
          />
        </label>

        <label>
          Model
          <input
            type="text"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            placeholder="Corolla"
          />
        </label>

        <label>
          Year
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
          />
        </label>

        <label>
          License Plate
          <input
            type="text"
            value={licensePlate}
            onChange={(e) => setLicensePlate(e.target.value)}
            placeholder="ABC 123"
          />
        </label>

        <label>
          Daily Rate ($)
          <input
            type="text"
            inputMode="decimal"
            value={dailyRateInput}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => handleDailyRateChange(e.target.value)}
            onBlur={handleDailyRateBlur}
          />
        </label>

        <label>
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value as CarStatus)}>
            <option value="AVAILABLE">AVAILABLE</option>
            <option value="RENTED">RENTED</option>
            <option value="MAINTENANCE">MAINTENANCE</option>
          </select>
        </label>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : isEditing ? 'Update Car' : 'Create Car'}
        </button>
      </form>
    </section>
  );
}

export default CarFormPage;