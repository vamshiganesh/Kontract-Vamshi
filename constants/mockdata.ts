export interface Agreement {
  id: string;
  propertyAddress: string;
  monthlyRent: number;
  nextPaymentDate: string;
  status: 'PAID' | 'PENDING' | 'OVERDUE';
  tenantName?: string;
  landlordName?: string;
  securityDeposit: number;
  leaseTerm: number;
  leaseStartDate: string;
  leaseEndDate: string;
}

export interface Issue {
  id: string;
  propertyId: string;
  description: string;
  media: MediaItem[];
  aiSuggestion?: {
    clause: string;
    resolution: string;
  };
  status: 'PENDING' | 'RESOLVED' | 'DISPUTED';
  createdAt: string;
}

export interface MediaItem {
  id: string;
  uri: string;
  timestamp: string;
  type: 'photo' | 'video';
}

export const mockAgreements: Agreement[] = [
  {
    id: '1',
    propertyAddress: '123 Main Street, Anytown, USA',
    monthlyRent: 2500,
    nextPaymentDate: '2024-10-15',
    status: 'PAID',
    tenantName: 'Jane Doe',
    landlordName: 'John Smith',
    securityDeposit: 2500,
    leaseTerm: 12,
    leaseStartDate: '2024-01-01',
    leaseEndDate: '2025-01-01',
  },
  {
    id: '2',
    propertyAddress: '456 Oak Avenue, Springfield',
    monthlyRent: 1800,
    nextPaymentDate: '2024-10-20',
    status: 'PENDING',
    tenantName: 'Alice Johnson',
    landlordName: 'Bob Williams',
    securityDeposit: 1800,
    leaseTerm: 12,
    leaseStartDate: '2024-02-01',
    leaseEndDate: '2025-02-01',
  },
];
