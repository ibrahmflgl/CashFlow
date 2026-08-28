import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Category } from '../../models/category';
import { Transaction } from '../../models/transaction';
import { CategoryService } from '../../services/category.service';
import { getErrorMessage } from '../../services/message.helper';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-transaction',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './transaction.component.html',
  styleUrl: './transaction.component.css'
})
export class TransactionComponent implements OnInit {
  transactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];
  pagedTransactions: Transaction[] = [];
  categories: Category[] = [];
  message = '';
  errorMessage = '';
  loading = false;
  editingId: number | null = null;
  pageSize = 8;
  currentPage = 1;

  filterForm = this.formBuilder.group({
    type: [''],
    categoryId: [''],
    startDate: [''],
    endDate: ['']
  });

  form = this.formBuilder.group({
    type: ['Expense', Validators.required],
    categoryId: [null as number | null, Validators.required],
    amount: [null as number | null, [Validators.required, Validators.min(0.01)]],
    transactionDate: ['', Validators.required],
    description: ['', [Validators.required, Validators.minLength(2)]]
  });

  constructor(
    private formBuilder: FormBuilder,
    private transactionService: TransactionService,
    private categoryService: CategoryService,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.form.controls.type.valueChanges.subscribe(() => {
      const current = this.form.controls.categoryId.value;
      const stillValid = this.filteredCategories.some((c) => c.id === current);
      if (!stillValid) {
        this.form.controls.categoryId.setValue(null);
      }
    });

    this.load();
  }

  get filteredCategories(): Category[] {
    const type = this.form.controls.type.value;
    return this.categories.filter((c) => c.isActive && (!type || c.type === type));
  }

  load(): void {
    this.loading = true;
    this.errorMessage = '';

    this.categoryService.getAll().subscribe({
      next: (response) => {
        this.categories = response.data ?? [];
      },
      error: (error) => {
        this.errorMessage = getErrorMessage(error);
      }
    });

    this.reloadTransactions();
  }

  reloadTransactions(): void {
    const type = this.filterForm.controls.type.value;
    const categoryId = this.filterForm.controls.categoryId.value;
    const startDate = this.filterForm.controls.startDate.value;
    const endDate = this.filterForm.controls.endDate.value;

    const request$ = categoryId
      ? this.transactionService.getByCategoryId(Number(categoryId))
      : startDate && endDate
        ? this.transactionService.getByDateRange(startDate, endDate)
        : type
          ? this.transactionService.getByType(type)
          : this.transactionService.getAll();

    request$.subscribe({
      next: (response) => {
        this.transactions = response.data ?? [];
        this.applyLocalFilters();
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = getErrorMessage(error);
        this.loading = false;
      }
    });
  }

  applyLocalFilters(): void {
    const type = this.filterForm.controls.type.value;
    const categoryId = this.filterForm.controls.categoryId.value;
    const startDate = this.filterForm.controls.startDate.value;
    const endDate = this.filterForm.controls.endDate.value;

    this.filteredTransactions = this.transactions.filter((item) => {
      const typeOk = !type || item.type === type;
      const categoryOk = !categoryId || item.categoryId === Number(categoryId);
      const date = item.transactionDate.substring(0, 10);
      const startOk = !startDate || date >= startDate;
      const endOk = !endDate || date <= endDate;
      return typeOk && categoryOk && startOk && endOk;
    });

    this.currentPage = 1;
    this.updatePagedTransactions();
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredTransactions.length / this.pageSize));
  }

  updatePagedTransactions(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    this.pagedTransactions = this.filteredTransactions.slice(start, start + this.pageSize);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) {
      return;
    }

    this.currentPage = page;
    this.updatePagedTransactions();
  }

  applyFilters(): void {
    this.reloadTransactions();
  }

  clearFilters(): void {
    this.filterForm.reset({ type: '', categoryId: '', startDate: '', endDate: '' });
    this.reloadTransactions();
  }

  submit(): void {
    this.message = '';
    this.errorMessage = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMessage = 'Form alanlarını kontrol edin.';
      return;
    }

    const value = this.form.getRawValue();
    const payload: Transaction = {
      id: this.editingId ?? 0,
      categoryId: Number(value.categoryId),
      type: value.type ?? 'Expense',
      amount: Number(value.amount),
      transactionDate: value.transactionDate ?? '',
      description: value.description ?? '',
      createdDate: this.editingId ? this.transactions.find((t) => t.id === this.editingId)?.createdDate ?? new Date().toISOString() : new Date().toISOString()
    };

    const request$ = this.editingId
      ? this.transactionService.update(payload)
      : this.transactionService.add(payload);

    request$.subscribe({
      next: (response) => {
        if (!response.success) {
          this.errorMessage = response.message;
          return;
        }

        this.message = response.message;
        this.resetForm();
        this.reloadTransactions();
      },
      error: (error) => {
        this.errorMessage = getErrorMessage(error);
      }
    });
  }

  edit(item: Transaction): void {
    this.editingId = item.id;
    this.form.setValue({
      type: item.type,
      categoryId: item.categoryId,
      amount: item.amount,
      transactionDate: item.transactionDate.substring(0, 10),
      description: item.description
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  remove(item: Transaction): void {
    if (!confirm('Bu işlemi silmek istediğinize emin misiniz?')) {
      return;
    }

    this.transactionService.delete(item).subscribe({
      next: (response) => {
        if (!response.success) {
          this.errorMessage = response.message;
          return;
        }

        this.message = response.message;
        this.reloadTransactions();
      },
      error: (error) => {
        this.errorMessage = getErrorMessage(error);
      }
    });
  }

  resetForm(): void {
    this.editingId = null;
    this.form.reset({
      type: 'Expense',
      categoryId: null,
      amount: null,
      transactionDate: '',
      description: ''
    });
  }

  categoryName(categoryId: number): string {
    return this.categories.find((c) => c.id === categoryId)?.name ?? '-';
  }

  typeLabel(type: string): string {
    return type === 'Income' ? 'Gelir' : 'Gider';
  }

  invalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!control && control.invalid && control.touched;
  }
}
