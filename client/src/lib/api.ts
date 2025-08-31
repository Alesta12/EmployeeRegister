const API_BASE_URL = '/api';

export interface RegistrationData {
  name: string;
  email: string;
  phoneNumber: string;
}

export interface OTPVerificationData {
  otp: string;
  email: string;
  name: string;
  phoneNumber: string;
}

export async function registerEmployee(data: RegistrationData): Promise<any> {
  try {
    console.log('Registering employee with data:', data);
    const response = await fetch(`${API_BASE_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Registration error:', errorText);
      throw new Error(`Registration failed: ${errorText || response.statusText}`);
    }

    const result = await response.json();
    console.log('Registration successful:', result);
    return result;
  } catch (error) {
    console.error('Network error during registration:', error);
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Unable to connect to the registration service. Please check your internet connection and try again.');
    }
    throw error;
  }
}

export async function verifyOTP(data: OTPVerificationData): Promise<any> {
  try {
    console.log('Verifying OTP with data:', data);
    
    const response = await fetch(`${API_BASE_URL}/verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    console.log('OTP Response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('OTP verification error:', errorData);
      throw new Error(errorData.details || errorData.error || 'OTP verification failed');
    }

    const result = await response.json();
    console.log('OTP verification successful:', result);
    return result;
  } catch (error) {
    console.error('Network error during OTP verification:', error);
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Unable to connect to the verification service. Please check your internet connection and try again.');
    }
    throw error;
  }
}
