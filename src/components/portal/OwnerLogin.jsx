import React, { useState, useEffect } from 'react';
import {
  Lock,
  Mail,
  ArrowLeft,
  ShieldCheck,
  KeyRound,
  AlertCircle,
  CheckCircle,
  User,
  Phone,
  Landmark,
  Check,
  Eye,
  EyeOff,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { authApi, isSupabaseConfigured, supabase } from '../../lib/supabaseClient';
import { companyData } from '../../data/companyData';
import HeroBackdrop from '../HeroBackdrop';

export default function OwnerLogin({ onReturnHome }) {
  const { login, signup, loginDemo } = useAuth();

  // Auth mode: 'signin', 'signup', or 'reset-password'
  const [authMode, setAuthMode] = useState('signin');

  // Sign In fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Sign Up fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountName, setAccountName] = useState('');

  // New Password fields (for recovery from email link)
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  // Password visibility states
  const [showPassword, setShowPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Password reset modal state
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetStatus, setResetStatus] = useState({ loading: false, success: '', error: '' });

  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash || '';
      if (hash.includes('reset-password') || hash.includes('type=recovery') || hash.includes('access_token')) {
        setAuthMode('reset-password');
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);

    let sub = null;
    if (isSupabaseConfigured && supabase) {
      const { data } = supabase.auth.onAuthStateChange((event) => {
        if (event === 'PASSWORD_RECOVERY') {
          setAuthMode('reset-password');
        }
      });
      sub = data.subscription;
    }

    return () => {
      window.removeEventListener('hashchange', checkHash);
      if (sub) sub.unsubscribe();
    };
  }, []);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    setIsSubmitting(true);

    const res = await login(email, password);
    if (!res.success) {
      setErrorMessage(res.error || 'Invalid credentials. Please check your email or password.');
    }
    setIsSubmitting(false);
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (signupPassword.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }

    if (signupPassword !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);

    const res = await signup({
      email,
      password: signupPassword,
      fullName,
      phone,
      bankName,
      accountNumber,
      accountName,
    });

    if (res.success) {
      if (!res.autoLogin) {
        setSuccessMessage(res.message || 'Account created! Please check your email to confirm, then sign in.');
        setAuthMode('signin');
        setPassword('');
      }
    } else {
      setErrorMessage(res.error || 'Failed to create account.');
    }
    setIsSubmitting(false);
  };

  const handleSendResetLink = async (e) => {
    e.preventDefault();
    if (!resetEmail) return;
    setResetStatus({ loading: true, success: '', error: '' });

    try {
      if (isSupabaseConfigured) {
        await authApi.resetPassword(resetEmail);
        setResetStatus({
          loading: false,
          success: 'Password reset link sent! Check your inbox (and spam folder).',
          error: '',
        });
      } else {
        setResetStatus({
          loading: false,
          success: '',
          error: 'Password reset requires Supabase Auth configuration.',
        });
      }
    } catch (err) {
      setResetStatus({
        loading: false,
        success: '',
        error: err.message || 'Failed to send reset link.',
      });
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (newPassword.length < 6) {
      setErrorMessage('New password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      if (isSupabaseConfigured) {
        await authApi.updatePassword(newPassword);
        setSuccessMessage('Your password has been updated! You can now sign in with your new password.');
        setAuthMode('signin');
        setPassword(newPassword);
        window.location.hash = '#portal';
      }
    } catch (err) {
      setErrorMessage(err.message || 'Failed to update password. The link may have expired.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'w-full bg-[#F5F5F7] border border-black/[0.08] rounded-xl py-2.5 text-base sm:text-sm text-[#1D1D1F] placeholder-slate-500 focus:outline-none focus:bg-white focus:border-[#8A6218] transition-colors';

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      <HeroBackdrop />

      {/* Top Bar with Liquid Glass Return Button */}
      <div className="absolute top-5 left-5 z-20">
        <button
          type="button"
          onClick={onReturnHome}
          className="min-h-[42px] px-4 py-2 text-sm font-medium text-[#1D1D1F] rounded-full liquid-glass-btn inline-flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Royal Haven</span>
        </button>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-[460px] relative z-10 px-4">
        {/* Brand Header */}
        <div className="text-center space-y-2.5 mb-6 mt-12 sm:mt-0">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white border border-black/[0.08] shadow-sm overflow-hidden">
            <img
              src="/images/logo-emblem.jpg"
              alt="Royal Haven"
              className="w-11 h-11 object-contain"
            />
          </div>

          <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#1D1D1F]">
            Property Owner Portal
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-600 max-w-sm mx-auto leading-relaxed">
            Real-time rent remittance statements, inspection photos, and tenancy documents.
          </p>
        </div>

        {/* Main Apple Panel */}
        <div className="apple-panel p-6 sm:p-8 relative">
          {/* Apple Segmented Control */}
          {authMode !== 'reset-password' ? (
            <div className="grid grid-cols-2 gap-1 p-1 bg-[#F5F5F7] rounded-full border border-black/[0.06] mb-6">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signin');
                  setErrorMessage('');
                }}
                className={`min-h-[40px] py-2 text-sm font-medium rounded-full transition-colors cursor-pointer ${
                  authMode === 'signin'
                    ? 'bg-white text-[#1D1D1F] shadow-[0_1px_3px_rgba(0,0,0,0.1)]'
                    : 'text-slate-600 hover:text-[#1D1D1F]'
                }`}
              >
                Sign In
              </button>

              <button
                type="button"
                onClick={() => {
                  setAuthMode('signup');
                  setErrorMessage('');
                }}
                className={`min-h-[40px] py-2 text-sm font-medium rounded-full transition-colors cursor-pointer ${
                  authMode === 'signup'
                    ? 'bg-white text-[#1D1D1F] shadow-[0_1px_3px_rgba(0,0,0,0.1)]'
                    : 'text-slate-600 hover:text-[#1D1D1F]'
                }`}
              >
                Register Owner
              </button>
            </div>
          ) : (
            <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl mb-6 flex items-center gap-2.5 text-amber-950 text-sm font-medium">
              <KeyRound className="w-4 h-4 text-[#8A6218] shrink-0" />
              <span>Password Recovery: Set your new password</span>
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* 1. RESET PASSWORD FORM */}
          {authMode === 'reset-password' && (
            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-800 mb-1.5">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className={`${inputClass} pl-10 pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-900 p-1 cursor-pointer"
                    aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                  >
                    {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-800 mb-1.5">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showConfirmNewPassword ? 'text' : 'password'}
                    required
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    placeholder="Repeat new password"
                    className={`${inputClass} pl-10 pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmNewPassword(!showConfirmNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-900 p-1 cursor-pointer"
                    aria-label={showConfirmNewPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[48px] py-3 text-[15px] font-medium text-white rounded-full liquid-glass-brass inline-flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>{isSubmitting ? 'Updating Password...' : 'Save New Password'}</span>
              </button>

              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signin');
                    window.location.hash = '#portal';
                  }}
                  className="text-sm text-slate-600 hover:text-[#1D1D1F] cursor-pointer"
                >
                  Return to Sign In
                </button>
              </div>
            </form>
          )}

          {/* 2. SIGN IN FORM */}
          {authMode === 'signin' && (
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label htmlFor="owner-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Registered Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="owner-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="owner@example.com"
                    autoComplete="email"
                    className={`${inputClass} pl-10 pr-4`}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="owner-password" className="block text-sm font-medium text-slate-800">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setResetEmail(email);
                      setShowForgotModal(true);
                      setResetStatus({ loading: false, success: '', error: '' });
                    }}
                    className="text-xs font-medium text-[#8A6218] hover:text-[#724F12] underline underline-offset-2 cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="owner-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className={`${inputClass} pl-10 pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-900 p-1 cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[48px] py-3 text-[15px] font-medium text-white rounded-full liquid-glass-brass inline-flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                <KeyRound className="w-4 h-4" />
                <span>{isSubmitting ? 'Signing in...' : 'Access Owner Dashboard'}</span>
              </button>

              {/* 1-Click Demo Landlord Preview */}
              <div className="pt-4 border-t border-black/[0.07] text-center space-y-2.5 mt-4">
                <button
                  type="button"
                  onClick={() => loginDemo()}
                  className="w-full min-h-[46px] py-2.5 px-4 text-sm font-medium text-[#1D1D1F] rounded-full liquid-glass-btn inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Preview Demo Landlord Portal</span>
                  <ArrowRight className="w-4 h-4 text-[#8A6218]" />
                </button>
                <p className="text-xs text-slate-600">
                  Explore a sample Lekki Phase 1 portfolio with live statements &amp; inspections.
                </p>
              </div>
            </form>
          )}

          {/* 3. SIGN UP FORM */}
          {authMode === 'signup' && (
            <form onSubmit={handleSignUp} className="space-y-3.5">
              <div>
                <label className="block text-sm font-medium text-slate-800 mb-1">
                  Full Name / Entity Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Chief Adeleke Johnson"
                    className={`${inputClass} pl-10 pr-4`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-1">
                    Email *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="owner@gmail.com"
                      className={`${inputClass} pl-10 pr-3`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-1">
                    Phone *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 800 000 0000"
                      className={`${inputClass} pl-10 pr-3`}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-1">
                    Create Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showSignupPassword ? 'text' : 'password'}
                      required
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="Min. 6 chars"
                      className={`${inputClass} pl-3.5 pr-10`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignupPassword(!showSignupPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 p-1 cursor-pointer"
                      aria-label={showSignupPassword ? 'Hide password' : 'Show password'}
                    >
                      {showSignupPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-1">
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                      className={`${inputClass} pl-3.5 pr-10`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 p-1 cursor-pointer"
                      aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Optional Remittance Bank Details */}
              <div className="p-3.5 bg-[#F5F5F7] rounded-xl border border-black/[0.06] space-y-2.5">
                <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                  <Landmark className="w-3.5 h-3.5 text-[#8A6218]" />
                  <span>Direct Remittance Bank Details (Optional)</span>
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    placeholder="Bank (e.g. Zenith)"
                    className="w-full bg-white border border-black/[0.08] rounded-lg px-3 py-2 text-sm text-[#1D1D1F] placeholder-slate-500 focus:outline-none focus:border-[#8A6218]"
                  />
                  <input
                    type="text"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    placeholder="10-Digit NUBAN"
                    className="w-full bg-white border border-black/[0.08] rounded-lg px-3 py-2 text-sm text-[#1D1D1F] placeholder-slate-500 focus:outline-none focus:border-[#8A6218]"
                  />
                  <input
                    type="text"
                    value={accountName}
                    onChange={(e) => setAccountName(e.target.value)}
                    placeholder="Account Name"
                    className="w-full bg-white border border-black/[0.08] rounded-lg px-3 py-2 text-sm text-[#1D1D1F] placeholder-slate-500 focus:outline-none focus:border-[#8A6218]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[48px] py-3 text-[15px] font-medium text-white rounded-full liquid-glass-brass inline-flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                <span>{isSubmitting ? 'Creating Account...' : 'Create Owner Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* Footer Security Notice */}
          <div className="mt-5 pt-5 border-t border-black/[0.07] text-center space-y-2">
            <div className="flex items-center justify-center gap-1.5 text-xs text-slate-600">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Encrypted with Row-Level Database Security</span>
            </div>

            <p className="text-xs text-slate-600">
              Need assistance?{' '}
              <a
                href={`https://wa.me/${companyData.whatsapp}?text=Hello%20Royal%20Haven,%20I%20am%20a%20property%20owner%20and%20need%20assistance%20with%20my%20Owner%20Portal%20account.`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8A6218] hover:text-[#724F12] font-semibold underline underline-offset-2"
              >
                WhatsApp Owner Concierge
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/45 backdrop-blur-md">
          <div className="apple-panel max-w-md w-full p-6 sm:p-8 relative">
            <h2 className="font-serif text-xl font-semibold text-[#1D1D1F] mb-2">
              Reset Owner Portal Password
            </h2>
            <p className="text-sm text-slate-600 mb-5 leading-relaxed">
              Enter your registered email address and we will send a secure password reset link to your inbox.
            </p>

            {resetStatus.success && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{resetStatus.success}</span>
              </div>
            )}

            {resetStatus.error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{resetStatus.error}</span>
              </div>
            )}

            <form onSubmit={handleSendResetLink} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-800 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="owner@example.com"
                  className={`${inputClass} px-4`}
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="min-h-[42px] px-4 py-2 rounded-full bg-[#F5F5F7] hover:bg-slate-200 text-slate-800 text-sm font-medium cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={resetStatus.loading}
                  className="min-h-[42px] px-5 py-2 rounded-full liquid-glass-brass text-white text-sm font-medium disabled:opacity-50 cursor-pointer"
                >
                  {resetStatus.loading ? 'Sending...' : 'Send Reset Link'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
