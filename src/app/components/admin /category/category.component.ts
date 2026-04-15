import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Category, CategoryServiceService } from '../../../services/category-service.service';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})
export class CategoryComponent implements OnInit {
  categories: Category[] = [];
  newCategory: Category = {name: '',imageUrl: ''};
  isEdit = false;
  imagePreview: string | null = null;
loading: boolean = false;

  // constructor(private categoryService: CategoryService) {}
  constructor(
  private categoryService: CategoryServiceService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  // loadCategories() {
  //   this.categoryService.getAll().subscribe({
  //     next:(res) => {
  //       this.categories = res;
  //       console.log('Categories From Backend:',res);
        
  //     },
  //     error: (err) => {
  //       console.error('Error Fetching Categories:',err);
  //     }
  
  //   });
  // }
 loadCategories() {
  this.loading = true; // ✅ start loader

  this.categoryService.getAll().subscribe({
    next: (res) => {
      console.log('Categories From Backend:', res);
      this.categories = res || [];
      this.loading = false; // ✅ stop loader
    },
    error: (err) => {
      console.error('Error Fetching Categories:', err);
      this.loading = false; // ✅ stop loader even on error
    }
  });
}

  success: string = '';
  error: string = '';

  // onImageSelected(event: any) {
  //   const file = event?.target.files[0];
  //   if (!file) return;

  //   const reader = new FileReader();
  //   reader.onload = () => {
  //     this.newCategory.imageUrl = reader.result as string;
  //     this.imagePreview = reader.result as string;
  //   };
  //   reader.readAsDataURL(file);
  // }
  onImageSelected(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    this.newCategory.imageUrl = reader.result as string;
    this.imagePreview = reader.result as string;

    this.cdr.detectChanges(); // ✅ FIX
  };
  reader.readAsDataURL(file);
}

  // addCategory() {
  //   this.categoryService.add(this.newCategory).subscribe({
  //     next: () => {
  //       alert("Category Added Successfully");
  //       this.resetForm();
  //       this.loadCategories();
  //     }
  //   });
  // }

  addCategory() {
  this.categoryService.add(this.newCategory).subscribe({
    next: (res) => {
      console.log("Add Response",res);
      alert("Category Added Successfully");

      this.loadCategories();
      

      this.resetForm();
      
    },
    error: (err) => {
      console.error(err);
    }
  });
}

  editCategory(c: Category) {
    this.isEdit = true;
    this.newCategory = { ...c };
    this.imagePreview = c.imageUrl;
  }


  resetForm() {
    this.isEdit = false;
    this.newCategory = {name: '' ,imageUrl: ''};
    this.imagePreview = null;
  }

  updateCategory() {
    if (!this.newCategory.id) return;

    this.categoryService.update(this.newCategory.id, this.newCategory).subscribe({
      next: (res) => {
        this.success = "Category Updated Successfully";
        this.loadCategories();
        this.resetForm();
      },
      error: (err) => {
        this.error = err.error ||err.message || "Failed To Update Category";
      }
    });
  }

}
