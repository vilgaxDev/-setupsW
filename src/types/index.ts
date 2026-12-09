export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  item: string;
  quantity: number;
  area: string;
  source: 'TikTok' | 'Poster QR' | 'WhatsApp' | 'Instagram';
  status: 'New' | 'Packed' | 'On the way' | 'Delivered';
  time: string;
  photoUrl?: string;
  priceKes: number;
  paymentMethod?: string;
  mpesaRef?: string;
  paymentStatus?: 'Paid' | 'Pending';
}

export interface InvoiceDetails {
  invoiceNumber: string;
  customerName: string;
  item: string;
  quantity: number;
  totalKes: number;
  mpesaRef: string;
  tillNumber: string;
  status: 'PAID' | 'PENDING';
  date: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  time: string;
  imageUrl?: string;
  options?: string[];
  orderDetails?: {
    item: string;
    quantity: number;
    area: string;
    estimatedDelivery: string;
  };
  invoiceCard?: InvoiceDetails;
}

export interface ContactInquiry {
  id: string;
  name: string;
  businessName: string;
  phone: string;
  email: string;
  category: string;
  monthlyOrders: string;
  notes: string;
  submittedAt: string;
}

export interface DemoBooking {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  channel: 'WhatsApp Call' | 'Google Meet' | 'Phone Call';
}
