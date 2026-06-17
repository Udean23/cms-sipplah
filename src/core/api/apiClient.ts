const BASE_URL = 'http://localhost:8000/api';

interface RequestOptions {
  method?: string;
  body?: any;
  headers?: Record<string, string>;
}

async function request(endpoint: string, options: RequestOptions = {}) {
  const token = sessionStorage.getItem('token');
  const headers: Record<string, string> = {
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // Jika body bukan FormData, stringify dan set Content-Type JSON
  let body = options.body;
  if (body && !(body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(body);
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: options.method || 'GET',
    headers,
    body,
  });

  if (response.status === 401) {
    sessionStorage.clear();
    window.location.href = '/';
    throw new Error('Unauthorized');
  }

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Terjadi kesalahan sistem.');
  }

  return data;
}

export const apiClient = {
  get: (endpoint: string) => request(endpoint),
  
  post: (endpoint: string, body: any) => 
    request(endpoint, { method: 'POST', body }),
    
  put: (endpoint: string, body: any) => 
    request(endpoint, { method: 'PUT', body }),
    
  delete: (endpoint: string) => 
    request(endpoint, { method: 'DELETE' }),

  postMultipart: (endpoint: string, formData: FormData) =>
    request(endpoint, {
      method: 'POST',
      body: formData,
    }),
  // Raw GET used for file downloads (returns Response so caller can get blob)
  getRaw: async (endpoint: string) => {
    const token = sessionStorage.getItem('token');
    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const response = await fetch(`${BASE_URL}${endpoint}`, { method: 'GET', headers });
    if (response.status === 401) {
      sessionStorage.clear();
      window.location.href = '/';
      throw new Error('Unauthorized');
    }
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || 'Terjadi kesalahan sistem.');
    }
    return response;
  }
};
