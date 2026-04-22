import { Component, OnInit } from '@angular/core';
import { IProduct, ProductService } from '../../../services/product.service';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { CategoryService, ICategory } from '../../../services/category-service.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule,CurrencyPipe],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {

  products: IProduct[] = [];
  categories: ICategory[] = [];

  constructor(private productService: ProductService , private categoryService:CategoryService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAll().subscribe ({
      next:(res) => {
        this.products = res;
      },
      error: (err) => {
        console.log("Error Fetching Products",err)
      }
    });
  }

  loadCategories() {
    this.categoryService.getAll().subscribe({
      next:(res) => {
        this.categories = res;
      },
      error: (err) => {
        console.log("Error Fetching Categories",err)
      }
    });
  }


}
