import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Balance } from '../../models/balance';
import { Category } from '../../models/category';
import { MonthlyBalance } from '../../models/monthly-balance';
import { Transaction } from '../../models/transaction';
import { CategoryService } from '../../services/category.service';
import { getErrorMessage } from '../../services/message.helper';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  balance: Balance = { totalIncome: 0, totalExpense: 0, balance: 0 };
  transactions: Transaction[] = [];
  categories: Category[] = [];
  monthlySummary: MonthlyBalance[] = [];
  chartMax = 1;
  errorMessage = '';
  loading = false;

  constructor(
    private transactionService: TransactionService,
    private categoryService: CategoryService,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.load();
  }

  load(): void {
    this.loading = true;
    this.errorMessage = '';

    this.transactionService.getBalanceSummary().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.balance = response.data;
        }
      },
      error: (error) => {
        this.errorMessage = getErrorMessage(error);
        this.loading = false;
      }
    });

    this.transactionService.getMonthlySummary(6).subscribe({
      next: (response) => {
        this.monthlySummary = response.data ?? [];
        const values = this.monthlySummary.flatMap((m) => [m.totalIncome, m.totalExpense]);
        this.chartMax = Math.max(1, ...values);
      },
      error: (error) => {
        this.errorMessage = getErrorMessage(error);
      }
    });

    this.categoryService.getAll().subscribe({
      next: (response) => {
        this.categories = response.data ?? [];
      },
      error: (error) => {
        this.errorMessage = getErrorMessage(error);
      }
    });

    this.transactionService.getAll().subscribe({
      next: (response) => {
        this.transactions = (response.data ?? [])
          .slice()
          .sort((a, b) => b.transactionDate.localeCompare(a.transactionDate))
          .slice(0, 8);
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = getErrorMessage(error);
        this.loading = false;
      }
    });
  }

  barHeight(value: number): number {
    return Math.max(4, Math.round((value / this.chartMax) * 140));
  }

  categoryName(categoryId: number): string {
    return this.categories.find((c) => c.id === categoryId)?.name ?? '-';
  }

  typeLabel(type: string): string {
    return type === 'Income' ? 'Gelir' : 'Gider';
  }
}
