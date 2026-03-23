const API_URL = 'http://localhost:5000/api';

interface ApiResponse<T = any> {
  status: string;
  data?: T;
  message?: string;
  error?: string;
}

class ApiService {
  private getHeaders(includeAuth = false): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (includeAuth) {
      const token = localStorage.getItem('token');
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }

    return headers;
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    let data;
    
    try {
      data = await response.json();
    } catch (error) {
      throw new Error('Invalid response from server');
    }

    if (!response.ok) {
      throw new Error(data.error || data.message || `Server error: ${response.status}`);
    }

    return data;
  }

  private async makeRequest<T>(url: string, options: RequestInit = {}): Promise<T> {
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          ...options.headers,
        },
      });
      return this.handleResponse<T>(response);
    } catch (error: any) {
      // Check if it's a network error
      if (error.message === 'Failed to fetch' || error.name === 'TypeError') {
        throw new Error('Cannot connect to server. Please make sure the backend is running on http://localhost:5000');
      }
      throw error;
    }
  }

  // Authentication
  async login(email: string, password: string): Promise<ApiResponse> {
    return this.makeRequest(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ email, password }),
    });
  }

  async register(userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
  }): Promise<ApiResponse> {
    return this.makeRequest(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(userData),
    });
  }

  async getProfile(): Promise<ApiResponse> {
    return this.makeRequest(`${API_URL}/auth/profile`, {
      headers: this.getHeaders(true),
    });
  }

  async updateProfile(userData: {
    firstName?: string;
    lastName?: string;
    phone?: string;
  }): Promise<ApiResponse> {
    return this.makeRequest(`${API_URL}/auth/profile`, {
      method: 'PUT',
      headers: this.getHeaders(true),
      body: JSON.stringify(userData),
    });
  }

  // Resorts
  async getResorts(filters?: {
    region?: string;
    country?: string;
    category?: string;
  }): Promise<ApiResponse> {
    const params = new URLSearchParams(filters as any);
    return this.makeRequest(`${API_URL}/resorts?${params}`);
  }

  async getResortBySlug(slug: string): Promise<ApiResponse> {
    return this.makeRequest(`${API_URL}/resorts/${slug}`);
  }

  async createResort(resortData: any): Promise<ApiResponse> {
    return this.makeRequest(`${API_URL}/resorts`, {
      method: 'POST',
      headers: this.getHeaders(true),
      body: JSON.stringify(resortData),
    });
  }

  async updateResort(id: string, resortData: any): Promise<ApiResponse> {
    return this.makeRequest(`${API_URL}/resorts/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(true),
      body: JSON.stringify(resortData),
    });
  }

  async deleteResort(id: string): Promise<ApiResponse> {
    return this.makeRequest(`${API_URL}/resorts/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders(true),
    });
  }

  // Bookings
  async checkAvailability(params: {
    resortId: string;
    checkInDate: string;
    checkOutDate: string;
    adults?: number;
    children?: number;
  }): Promise<ApiResponse> {
    const queryParams = new URLSearchParams(params as any);
    return this.makeRequest(`${API_URL}/bookings/availability?${queryParams}`);
  }

  async createBooking(bookingData: {
    resortId: string;
    roomIds: string[];
    checkInDate: string;
    checkOutDate: string;
    adults: number;
    children: number;
    specialRequests?: string;
  }): Promise<ApiResponse> {
    return this.makeRequest(`${API_URL}/bookings`, {
      method: 'POST',
      headers: this.getHeaders(true),
      body: JSON.stringify(bookingData),
    });
  }

  async getMyBookings(): Promise<ApiResponse> {
    return this.makeRequest(`${API_URL}/bookings/my-bookings`, {
      headers: this.getHeaders(true),
    });
  }

  async getBookingById(id: string): Promise<ApiResponse> {
    return this.makeRequest(`${API_URL}/bookings/${id}`, {
      headers: this.getHeaders(true),
    });
  }

  async getAllBookings(filters?: {
    status?: string;
    resortId?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<ApiResponse> {
    const params = new URLSearchParams(filters as any);
    return this.makeRequest(`${API_URL}/bookings?${params}`, {
      headers: this.getHeaders(true),
    });
  }

  async updateBookingStatus(id: string, status: string): Promise<ApiResponse> {
    return this.makeRequest(`${API_URL}/bookings/${id}/status`, {
      method: 'PATCH',
      headers: this.getHeaders(true),
      body: JSON.stringify({ status }),
    });
  }

  // Payments
  async createPaymentIntent(bookingId: string): Promise<ApiResponse> {
    return this.makeRequest(`${API_URL}/payments/create-intent`, {
      method: 'POST',
      headers: this.getHeaders(true),
      body: JSON.stringify({ bookingId }),
    });
  }

  async confirmPayment(paymentId: string, stripePaymentId: string): Promise<ApiResponse> {
    return this.makeRequest(`${API_URL}/payments/confirm`, {
      method: 'POST',
      headers: this.getHeaders(true),
      body: JSON.stringify({ paymentId, stripePaymentId }),
    });
  }

  async getPaymentsByBooking(bookingId: string): Promise<ApiResponse> {
    return this.makeRequest(`${API_URL}/payments/booking/${bookingId}`, {
      headers: this.getHeaders(true),
    });
  }

  async refundPayment(paymentId: string, amount?: number, reason?: string): Promise<ApiResponse> {
    return this.makeRequest(`${API_URL}/payments/${paymentId}/refund`, {
      method: 'POST',
      headers: this.getHeaders(true),
      body: JSON.stringify({ amount, reason }),
    });
  }

  // Health Check
  async healthCheck(): Promise<ApiResponse> {
    return this.makeRequest(`${API_URL.replace('/api', '')}/api/health`);
  }
}

export const api = new ApiService();
