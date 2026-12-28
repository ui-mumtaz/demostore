export type OrderStatus = 'new' | 'packed' | 'sent';

export interface OrderRequest {
  customer: string;
  address: string;
  phones: string[];
  total: number;
}

export interface Order extends OrderRequest {
  id: number;
  status: OrderStatus;
}
