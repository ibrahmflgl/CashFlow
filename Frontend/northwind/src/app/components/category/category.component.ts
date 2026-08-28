import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Category } from '../../models/category';
import { CategoryService } from '../../services/category.service';
import { getErrorMessage } from '../../services/message.helper';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})
export class CategoryComponent implements OnInit {
  categories: Category[] = [];
  filteredCategories: Category[] = [];
  typeFilter = '';
  message = '';
  errorMessage = '';
  loading = false;
  editingId: number | null = null;

  form = this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    type: ['Expense', Validators.required],
    isActive: [true]
  });

  constructor(
    private formBuilder: FormBuilder,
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

    const request$ = this.typeFilter
      ? this.categoryService.getByType(this.typeFilter)
      : this.categoryService.getAll();

    request$.subscribe({
      next: (response) => {
        this.categories = response.data ?? [];
        this.filteredCategories = this.categories;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = getErrorMessage(error);
        this.loading = false;
      }
    });
  }

  setTypeFilter(type: string): void {
    this.typeFilter = type;
    this.load();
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
    const payload: Category = {
      id: this.editingId ?? 0,
      name: value.name ?? '',
      type: value.type ?? 'Expense',
      isActive: value.isActive ?? true
    };

    const request$ = this.editingId
      ? this.categoryService.update(payload)
      : this.categoryService.add(payload);

    request$.subscribe({
      next: (response) => {
        if (!response.success) {
          this.errorMessage = response.message;
          return;
        }

        this.message = response.message;
        this.resetForm();
        this.load();
      },
      error: (error) => {
        this.errorMessage = getErrorMessage(error);
      }
    });
  }

  edit(category: Category): void {
    this.editingId = category.id;
    this.form.setValue({
      name: category.name,
      type: category.type,
      isActive: category.isActive
    });
  }

  remove(category: Category): void {
    if (!confirm(`"${category.name}" kategorisini silmek istediğinize emin misiniz?`)) {
      return;
    }

    this.categoryService.delete(category).subscribe({
      next: (response) => {
        if (!response.success) {
          this.errorMessage = response.message;
          return;
        }

        this.message = response.message;
        this.load();
      },
      error: (error) => {
        this.errorMessage = getErrorMessage(error);
      }
    });
  }

  resetForm(): void {
    this.editingId = null;
    this.form.reset({ name: '', type: 'Expense', isActive: true });
  }

  typeLabel(type: string): string {
    return type === 'Income' ? 'Gelir' : 'Gider';
  }

  invalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!control && control.invalid && control.touched;
  }
}
