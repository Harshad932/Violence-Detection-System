/**
 * API Service for Spring Boot Backend integration
 *
 * Endpoints:
 * - POST /auth/register         -> RegisterRequest { username, password, email } => String message
 * - POST /auth/login            -> LoginRequest { username (or email), password } => LoginResponse { token }
 * - POST /auth/forgot-password  -> ForgotPasswordRequest { email, username, newPassword, confirmPassword } => String message
 * - GET  /api/users/me          -> Headers: Authorization: Bearer <token> => UserProfileResponse { userId, username, email }
 * - POST /predict               -> Multipart form 'file' with Bearer token => PredictionResponse
 */

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080').replace(/\/$/, '');

async function handleResponse(response) {
  const contentType = response.headers.get('content-type') || '';
  let responseData;

  if (contentType.includes('application/json')) {
    responseData = await response.json();
  } else {
    responseData = await response.text();
  }

  if (!response.ok) {
    let errorMessage = 'An unexpected error occurred';

    if (responseData && typeof responseData === 'object' && responseData.message) {
      errorMessage = responseData.message;
    } else if (typeof responseData === 'string' && responseData.trim()) {
      errorMessage = responseData;
    } else if (response.status === 401) {
      errorMessage = 'Invalid username/email or password';
    } else if (response.status === 413) {
      errorMessage = 'Video file is too large. Please upload a smaller video (maximum 300MB).';
    } else if (response.status === 409) {
      errorMessage = 'User with this username or email already exists';
    } else if (response.status === 400) {
      errorMessage = 'Validation error. Please verify your input details.';
    }

    const error = new Error(errorMessage);
    error.status = response.status;
    error.data = responseData;
    throw error;
  }

  return responseData;
}

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

  const headers = { ...options.headers };
  if (!(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });
    return await handleResponse(response);
  } catch (err) {
    if (err instanceof TypeError && err.message.toLowerCase().includes('fetch')) {
      const networkError = new Error(
        'Unable to reach the server. Please check your network connection and try again.'
      );
      networkError.isNetworkError = true;
      throw networkError;
    }
    throw err;
  }
}

export const api = {
  /**
   * Register a new user
   * @param {{ username: string, email: string, password: string }} data
   * @returns {Promise<string>}
   */
  async register({ username, email, password }) {
    return request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        username: username.trim(),
        email: email.trim(),
        password,
      }),
    });
  },

  /**
   * Log in user using either username or email and obtain JWT token
   * @param {{ username: string, password: string }} data
   * @returns {Promise<{ token: string }>}
   */
  async login({ username, password }) {
    return request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        username: username.trim(),
        password,
      }),
    });
  },

  /**
   * Reset user password when username and email match (no email verification)
   * @param {{ email: string, username: string, newPassword: string, confirmPassword: string }} data
   * @returns {Promise<string>}
   */
  async forgotPassword({ email, username, newPassword, confirmPassword }) {
    return request('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({
        email: email.trim(),
        username: username.trim(),
        newPassword,
        confirmPassword,
      }),
    });
  },

  /**
   * Fetch current authenticated user profile
   * @param {string} token
   * @returns {Promise<{ userId: number, username: string, email: string }>}
   */
  async getCurrentUser(token) {
    return request('/api/users/me', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  /**
   * Upload video file and obtain violence detection prediction
   * @param {File|Blob} file
   * @param {string} token
   * @returns {Promise<object>}
   */
  async predictViolence(file, token) {
    const formData = new FormData();
    formData.append('file', file);

    return request('/predict', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
  },

  getBaseUrl() {
    return API_BASE_URL;
  },
};
