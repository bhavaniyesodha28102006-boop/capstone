const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// One helper for every request, using the Fetch API with async/await
export async function api(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Cannot reach the server. Please try again.');
  }

  const data = await response.json().catch(() => ({}));

  // Expired or invalid token: log out and go to the login page
  if (response.status === 401 && token) {
    localStorage.clear();
    window.location.assign('/login');
  }
  if (!response.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}
