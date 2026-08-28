export interface Transaction {
  id: number;
  categoryId: number;
  type: string;
  amount: number;
  transactionDate: string;
  description: string;
  createdDate: string;
}
