export type StockItem = {
  id: string;
  sku: string;
  name: string;
  category: string;
  availableQty: number;
  unit: string;
  reorderPoint: number;
};

export type BorrowRequestStatus = 'pending' | 'approved' | 'rejected' | 'returned';

export type BorrowRequest = {
  id: string;
  employeeName: string;
  employeeId: string;
  itemId: string;
  itemName: string;
  requestedQty: number;
  approvedQty?: number;
  status: BorrowRequestStatus;
  requestedAt: string;
  dueAt: string;
  returnedAt?: string;
  notes?: string;
};

export type StockMovement = {
  id: string;
  type: 'in' | 'out' | 'adjustment';
  itemName: string;
  qty: number;
  at: string;
  actor: string;
  reference?: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'employee' | 'manager' | 'admin';
  status: 'active' | 'blocked';
  lateReturns: number;
};

function isoDaysFromNow(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

export const stockItems: StockItem[] = [
  {
    id: 'it-001',
    sku: 'BOX-50x40',
    name: 'Cartons 50x40',
    category: 'Emballage',
    availableQty: 8,
    unit: 'unité',
    reorderPoint: 10,
  },
  {
    id: 'it-002',
    sku: 'GLOV-NIT-M',
    name: 'Gants nitrile (M)',
    category: 'EPI',
    availableQty: 120,
    unit: 'paire',
    reorderPoint: 60,
  },
  {
    id: 'it-003',
    sku: 'TAPE-48',
    name: 'Ruban adhésif 48mm',
    category: 'Emballage',
    availableQty: 45,
    unit: 'rouleau',
    reorderPoint: 25,
  },
  {
    id: 'it-004',
    sku: 'LABEL-A6',
    name: 'Étiquettes A6',
    category: 'Consommable',
    availableQty: 520,
    unit: 'feuille',
    reorderPoint: 200,
  },
];

export const borrowRequests: BorrowRequest[] = [
  {
    id: 'br-1001',
    employeeName: 'Amine El Fassi',
    employeeId: 'emp-014',
    itemId: 'it-001',
    itemName: 'Cartons 50x40',
    requestedQty: 12,
    status: 'pending',
    requestedAt: isoDaysFromNow(-1),
    dueAt: isoDaysFromNow(3),
    notes: 'Préparation expédition urgente',
  },
  {
    id: 'br-1002',
    employeeName: 'Sarah Benali',
    employeeId: 'emp-007',
    itemId: 'it-002',
    itemName: 'Gants nitrile (M)',
    requestedQty: 10,
    approvedQty: 10,
    status: 'approved',
    requestedAt: isoDaysFromNow(-4),
    dueAt: isoDaysFromNow(-1),
    notes: 'Zone réception',
  },
  {
    id: 'br-1003',
    employeeName: 'Youssef Kadiri',
    employeeId: 'emp-021',
    itemId: 'it-003',
    itemName: 'Ruban adhésif 48mm',
    requestedQty: 6,
    approvedQty: 6,
    status: 'returned',
    requestedAt: isoDaysFromNow(-10),
    dueAt: isoDaysFromNow(-6),
    returnedAt: isoDaysFromNow(-6),
  },
];

export const movements: StockMovement[] = [
  {
    id: 'mv-01',
    type: 'out',
    itemName: 'Gants nitrile (M)',
    qty: 10,
    at: isoDaysFromNow(-4),
    actor: 'Responsable',
    reference: 'BR-1002',
  },
  {
    id: 'mv-02',
    type: 'in',
    itemName: 'Étiquettes A6',
    qty: 1000,
    at: isoDaysFromNow(-12),
    actor: 'Admin',
    reference: 'PO-8821',
  },
  {
    id: 'mv-03',
    type: 'adjustment',
    itemName: 'Ruban adhésif 48mm',
    qty: -2,
    at: isoDaysFromNow(-3),
    actor: 'Responsable',
    reference: 'Inventaire',
  },
];

export const users: User[] = [
  {
    id: 'u-001',
    name: 'Admin Système',
    email: 'admin@gstock.local',
    role: 'admin',
    status: 'active',
    lateReturns: 0,
  },
  {
    id: 'u-002',
    name: 'Responsable Stock',
    email: 'manager@gstock.local',
    role: 'manager',
    status: 'active',
    lateReturns: 0,
  },
  {
    id: 'u-003',
    name: 'Sarah Benali',
    email: 'sarah@gstock.local',
    role: 'employee',
    status: 'active',
    lateReturns: 2,
  },
  {
    id: 'u-004',
    name: 'Amine El Fassi',
    email: 'amine@gstock.local',
    role: 'employee',
    status: 'blocked',
    lateReturns: 5,
  },
];
