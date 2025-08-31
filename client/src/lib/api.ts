const API_BASE_URL = 'https://employee-repo.onrender.com/employee-management';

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
  const response = await fetch(`${API_BASE_URL}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Registration failed: ${errorText || response.statusText}`);
  }

  return response.json();
}

export async function verifyOTP(data: OTPVerificationData): Promise<any> {
  const { otp, email, name, phoneNumber } = data;
  const url = `${API_BASE_URL}/authenticate-otp?otp=${encodeURIComponent(otp)}&email=${encodeURIComponent(email)}`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      name,
      phoneNumber,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OTP verification failed: ${errorText || response.statusText}`);
  }

  return response.json();
}
