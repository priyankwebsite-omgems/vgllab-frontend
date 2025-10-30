import React, { useState } from 'react';
import axios from 'axios';
import { CreditCard, AlertCircle } from 'lucide-react';
import { Modal } from './Modal';
import { Button } from './Button';
import { Input } from './Input';
import { Certificate } from '../types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  certificate: Certificate;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, certificate }) => {
  const [step, setStep] = useState<'form' | 'processing'>('form');
  const [formData, setFormData] = useState({
    client_name: '',
    email: '',
    mobile: '',
    address: '',
  });
  const [error, setError] = useState<string | null>(null);

  const API_BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:8000';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setStep('processing');

    try {
      const response = await axios.post(`${API_BASE_URL}/api/certificates/${certificate.id}/physical-orders`, {
        client_name: formData.client_name.trim(),
        email: formData.email.trim(),
        mobile: formData.mobile.trim(),
        address: formData.address.trim(),
      });

      const approvalUrl = response.data?.approval_url;
      if (approvalUrl) {
        window.location.href = approvalUrl;
        return;
      }

      throw new Error('Missing approval URL from payment provider.');
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const backendMessage = err.response?.data?.message;
        setError(
          backendMessage ||
          'We could not start the PayPal checkout. Please check your details and try again.'
        );
      } else {
        setError('We could not start the PayPal checkout. Please check your details and try again.');
      }
      setStep('form');
    }
  };

  const handleClose = () => {
    setStep('form');
    setFormData({
      client_name: '',
      email: '',
      mobile: '',
      address: '',
    });
    setError(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Purchase Physical Certificate" maxWidth="max-w-2xl">
      {step === 'form' && (
        <form onSubmit={handleSubmit}>
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Certificate:</strong> {certificate.certificate_number}
            </p>
            <p className="text-sm text-gray-700">
              <strong>Item:</strong> {certificate.title}
            </p>
            <p className="text-lg font-bold text-gray-900 mt-2">
              Total: $25.00
            </p>
          </div>

          <Input
            label="Full Name"
            value={formData.client_name}
            onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
            placeholder="John Doe"
            required
          />

          <Input
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="john@example.com"
            required
          />

          <Input
            label="Mobile Number"
            type="tel"
            value={formData.mobile}
            onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
            placeholder="+1 (555) 123-4567"
            required
          />

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Shipping Address <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="123 Main St, City, State, ZIP Code"
              required
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-400 focus:outline-none transition-colors duration-300"
            />
          </div>

          {error && (
            <div className="mb-4 flex items-center space-x-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              <AlertCircle className="h-5 w-5" />
              <span>{error}</span>
            </div>
          )}

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <CreditCard className="w-5 h-5 text-blue-600 mt-1" />
              <div className="text-sm text-blue-900">
                <p className="font-semibold mb-1">Payment Information</p>
                <p>
                  You will be redirected to PayPal to complete your purchase securely.
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <Button type="button" variant="outline" className='rounded-lg' onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" className="flex items-center space-x-2 rounded-lg">
              <CreditCard className="w-5 h-5" />
              <span>Proceed to Payment</span>
            </Button>
          </div>
        </form>
      )}

      {step === 'processing' && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-amber-400 mb-6"></div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Processing Payment...</h3>
          <p className="text-gray-600">Please wait while we connect you to PayPal.</p>
        </div>
      )}
    </Modal>
  );
};
