export type ApiError = {
  status: number;
  message: string;
  details?: unknown;
};

export type ApiClientOptions = {
  baseUrl?: string;
  getToken?: () => string | null;
};

export class ApiClient {
  private baseUrl: string;
  private getToken?: () => string | null;

  constructor(opts: ApiClientOptions = {}) {
    this.baseUrl = opts.baseUrl ?? (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:8000';
    this.getToken = opts.getToken;
  }

  async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const token = this.getToken?.() ?? null;

    const headers = new Headers(init.headers);
    if (!headers.has('Accept')) headers.set('Accept', 'application/json');

    const isFormData = typeof FormData !== 'undefined' && init.body instanceof FormData;
    if (!isFormData && init.body != null && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    if (token && !headers.has('Authorization')) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    const url = `${this.baseUrl}${path.startsWith('/') ? '' : '/'}${path}`;

    const res = await fetch(url, {
      ...init,
      headers,
    });

    const contentType = res.headers.get('content-type') ?? '';
    const hasJson = contentType.includes('application/json');
    const payload = hasJson ? await res.json().catch(() => null) : await res.text().catch(() => null);

    if (!res.ok) {
      const err: ApiError = {
        status: res.status,
        message: (payload && typeof payload === 'object' && 'message' in payload ? String((payload as any).message) : res.statusText) || 'API error',
        details: payload,
      };
      throw err;
    }

    return payload as T;
  }

  get<T>(path: string): Promise<T> {
    return this.request<T>(path, { method: 'GET' });
  }

  post<T>(path: string, body?: unknown): Promise<T> {
    return this.request<T>(path, {
      method: 'POST',
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  }

  put<T>(path: string, body?: unknown): Promise<T> {
    return this.request<T>(path, {
      method: 'PUT',
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  }

  delete<T>(path: string): Promise<T> {
    return this.request<T>(path, { method: 'DELETE' });
  }
}

export const api = new ApiClient();
