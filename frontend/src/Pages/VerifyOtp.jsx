import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import { useAuth } from '../contexts/AuthContext';
import BackButton from '../Components/BackButton';

const VerifyOtp = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();
  const { verifyOtp: verifyOtpAPI } = useAuth();
  const inputRefs = useRef([]);

  useEffect(() => {
    // Get email from session storage
    const authEmail = sessionStorage.getItem('authEmail');
    if (!authEmail) {
      navigate('/login');
      return;
    }
    setEmail(authEmail);
  }, [navigate]);

  const handleChange = (index, value) => {
    // Only allow numbers
    if (value && !/^\d+$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError('');

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    if (/^\d{6}$/.test(pastedData)) {
      const newOtp = pastedData.split('');
      setOtp(newOtp);
      inputRefs.current[5]?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    const code = otp.join('');
    if (code.length !== 6) {
      setError('Please enter the complete 6-digit OTP');
      return;
    }

    if (!email) {
      setError('Email not found. Please try logging in again.');
      return;
    }

    setLoading(true);
    try {
      await verifyOtpAPI(email, code);
      setMessage('OTP verified successfully! Redirecting...');
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (err) {
      setError(err.message || 'Invalid OTP. Please try again.');
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center pt-10 overflow-y-hidden relative">
      <Navbar />
      <div className="absolute top-24 left-4 md:left-10 z-10">
        <BackButton />
      </div>
      <section className="w-full max-w-md">
        <div className="bg-white/70 backdrop-blur-md rounded-3xl p-12 shadow-lg border border-white/50">
          <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
            Verify OTP
          </h1>
          <p className="text-gray-600 text-center mb-8">
            Enter the 6-digit code sent to <br />
            <span className="font-semibold">{email}</span>
          </p>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          {message && (
            <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg text-sm">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex justify-center gap-2">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={index === 0 ? handlePaste : undefined}
                  className="w-12 h-12 text-center text-xl font-semibold rounded-lg border-2 border-gray-300 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/50"
                  disabled={loading}
                />
              ))}
            </div>

            <button
              type="submit"
              disabled={loading || otp.join('').length !== 6}
              className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold py-3 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>
          </form>

          <p className="mt-6 text-center text-gray-600 text-sm">
            Didn't receive the code?{' '}
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="text-red-500 font-semibold hover:underline"
            >
              Try again
            </button>
          </p>
        </div>
      </section>
    </div>
  );
};

export default VerifyOtp;
