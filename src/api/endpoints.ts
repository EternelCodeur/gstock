import { api } from './client';
import type {
  BorrowRequestDto,
  Paginated,
  StockItemDto,
  StockMovementDto,
  UserDto,
} from './types';

export const endpoints = {
  auth: {
    me: () => api.get<UserDto>('/api/me'),
  },

  stock: {
    listItems: () => api.get<Paginated<StockItemDto>>('/api/stock/items'),
    listMovements: () => api.get<Paginated<StockMovementDto>>('/api/stock/movements'),
    adjust: (payload: { itemId: string; qty: number; reason?: string }) =>
      api.post<StockMovementDto>('/api/stock/adjust', payload),
  },

  borrow: {
    createRequest: (payload: { itemId: string; qty: number; note?: string }) =>
      api.post<BorrowRequestDto>('/api/borrow/requests', payload),
    listMyRequests: () => api.get<Paginated<BorrowRequestDto>>('/api/borrow/requests/me'),
    listPending: () => api.get<Paginated<BorrowRequestDto>>('/api/borrow/requests/pending'),
    approve: (id: string, payload: { approvedQty: number; note?: string }) =>
      api.post<BorrowRequestDto>(`/api/borrow/requests/${id}/approve`, payload),
    reject: (id: string, payload: { note?: string }) =>
      api.post<BorrowRequestDto>(`/api/borrow/requests/${id}/reject`, payload),
    validateReturn: (id: string, payload: { condition: 'ok' | 'damaged'; note?: string }) =>
      api.post<BorrowRequestDto>(`/api/borrow/requests/${id}/return`, payload),
  },

  admin: {
    listUsers: () => api.get<Paginated<UserDto>>('/api/admin/users'),
    createUser: (payload: { name: string; email: string; role: UserDto['role'] }) =>
      api.post<UserDto>('/api/admin/users', payload),
    updateUser: (id: string, payload: Partial<Pick<UserDto, 'name' | 'email' | 'role' | 'status'>>) =>
      api.put<UserDto>(`/api/admin/users/${id}`, payload),
    deleteUser: (id: string) => api.delete<void>(`/api/admin/users/${id}`),
    exportReport: () => api.get<Blob>('/api/admin/reports/export'),
  },
} as const;
