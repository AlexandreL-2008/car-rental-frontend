export const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export const getData = async <T>(url: string): Promise<T> => {
  const response = await fetch(url, {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  return (await response.json()) as T;
};

export const postData = async (url: string, newData?: unknown): Promise<Response> => {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: newData !== undefined ? JSON.stringify(newData) : undefined,
  });

  return response;
};

export const putData = async (
  url: string,
  id: string | number,
  updatedData: unknown
): Promise<Response> => {
  const response = await fetch(`${url}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updatedData),
  });

  return response;
};

export const deleteData = async (url: string, id: string | number): Promise<Response> => {
  const response = await fetch(`${url}/${id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to delete data: ${response.status} ${response.statusText}`);
  }

  return response;
};
