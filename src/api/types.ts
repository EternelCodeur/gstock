export type Role = 'employee' | 'manager' | 'admin';

export type UserStatus = 'active' | 'blocked';

export type UserDto = {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
  lateReturns: number;
};

export type StockItemDto = {
  id: string;
  sku: string;
  name: string;
  category: string;
  availableQty: number;
  unit: string;
  reorderPoint: number;
};

export type BorrowRequestStatus = 'pending' | 'approved' | 'rejected' | 'returned';

export type BorrowRequestDto = {
  id: string;
  employeeId: string;
  employeeName: string;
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

export type StockMovementType = 'in' | 'out' | 'adjustment';

export type StockMovementDto = {
  id: string;
  type: StockMovementType;
  itemId?: string;
  itemName: string;
  qty: number;
  at: string;
  actor: string;
  reference?: string;
};

export type Paginated<T> = {
  data: T[];
  meta?: {
    page: number;
    perPage: number;
    total: number;
  };
};
