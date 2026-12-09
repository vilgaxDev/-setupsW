// M-Pesa Payment Service
// Connects to the chezaQuiz-API-backend for M-Pesa STK Push payments

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

export interface MpesaPaymentRequest {
  phoneNumber: string;
  amount: number;
  plan: 'Starter' | 'Business';
  billing: 'monthly' | 'yearly';
  customerName: string;
  customerEmail: string;
  businessName: string;
}

export interface MpesaPaymentResponse {
  success: boolean;
  message: string;
  data?: {
    MerchantRequestID?: string;
    CheckoutRequestID?: string;
    ResponseCode?: string;
    ResponseDescription?: string;
    CustomerMessage?: string;
  };
  error?: string;
}

export const mpesaService = {
  /**
   * Initiate M-Pesa STK Push payment
   */
  async initiatePayment(paymentData: MpesaPaymentRequest): Promise<MpesaPaymentResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/payment/mpesa/stk-push`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          phone_number: paymentData.phoneNumber,
          amount: paymentData.amount,
          reference: `${paymentData.plan}-${paymentData.billing}`,
          customer_name: paymentData.customerName,
          customer_email: paymentData.customerEmail,
          business_name: paymentData.businessName,
          plan: paymentData.plan,
          billing_cycle: paymentData.billing,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Payment initiation failed: ${errorText}`);
      }

      const data = await response.json();
      return {
        success: true,
        message: 'Payment initiated successfully',
        data: data,
      };
    } catch (error) {
      console.error('M-Pesa payment error:', error);
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Payment initiation failed',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },

  /**
   * Query M-Pesa STK Push status
   */
  async queryPaymentStatus(checkoutRequestId: string): Promise<MpesaPaymentResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/payment/mpesa/query`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          checkout_request_id: checkoutRequestId,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to query payment status');
      }

      const data = await response.json();
      return {
        success: true,
        message: 'Payment status retrieved',
        data: data,
      };
    } catch (error) {
      console.error('M-Pesa query error:', error);
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Failed to query payment status',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
};
