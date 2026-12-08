import axios from 'axios';

export const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    if (status === 400) return 'Bad Request (validation failed)';
    if (status === 404) return 'Not Found';
    if (status === 409) return 'Conflict (invalid state transition)';
    return error.response?.data?.message || error.message;
  }
  return 'Unexpected error';
};

export const getErrorStatus = (error: unknown): number | undefined => {
  if (axios.isAxiosError(error)) return error.response?.status;
  return undefined;
};