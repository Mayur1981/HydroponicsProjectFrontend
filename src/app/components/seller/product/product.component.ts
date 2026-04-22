import { Component, OnInit } from '@angular/core';
import { IProduct, ProductService } from '../../../services/product.service';
import { CustomerService, ICustomer } from '../../../services/customer-service.service';
import { CategoryService, ICategory } from '../../../services/category-service.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnInit {


  products: IProduct[] = [];
  categories: ICategory[] = [];
  seller!: ICustomer;

  isEdit = false;


  newProduct: any = this.getEmptyProduct();

  imagePreview: string[] = [];

  constructor(private categoryService: CategoryService, private productService: ProductService, private customerService: CustomerService) { }


  // ngOnInit(): void {

  // }

  getEmptyProduct() {
    return {
      name: '',
      price: 0,
      stock: 0,
      available: true,
      categoryId: 0,
      imageUrls: [],
      specifications: []

    };
  }

  ngOnInit(): void {
    this.loadcategories();



    const userData = localStorage.getItem('seller');
    this.seller = userData ? JSON.parse(userData) : null;

    console.log("Seller from localStorage:", this.seller);
    this.loadproducts();
  }

  loadcategories() {
    this.categoryService.getAll().subscribe({
      next: (res) => {
        console.log('Categories loaded:', res);
        this.categories = res;
      },
      error: (err) => {
        console.error('Error while loading categories:', err);
      }
    })
  }

  loadproducts() {
    this.productService.getAll().subscribe({
      next: (res) => {
        console.log('Products loaded:', res);
        this.products = res;
      },
      error: (err) => {
        console.log('Error while loading productsL:', err);
      }
    })
  }


  onImageSelected(event: any) {
    const files = event.target.files;

    this.newProduct.imageUrls = [];
    this.imagePreview = [];

    if (!files.length) return;


    Array.from(files).forEach((file: any) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;


        this.newProduct.imageUrls.push(result);
        this.imagePreview.push(result);

      };
      reader.readAsDataURL(file);
    });
  }

  addSpecification() {
    this.newProduct.specifications.push({ name: '', value: '' });
  }


  removeSpecification(index: number) {
    this.newProduct.specification.splice(index, 1);
  }

  addProduct() {


    if (!this.seller || !this.seller.id) {

      alert('Seller not found. Please login again.');

      console.log("Seller value:", this.seller);

      return;

    }




    this.newProduct.sellerId = this.seller.id;
    this.productService.addProduct(this.newProduct).subscribe({
      next: () => {
        alert('Product Saved');

        this.resetForm();
        this.loadproducts();
      },
      error: err => alert('Error' + (err.error || err.message || JSON.stringify(err)))
    
    })
  }

  // editProduct(p: IProduct) {

  //   this.isEdit = true;
  //   console.log("Edit Product", p);

  //   this.newProduct = {
  //     name: p.name,
  //     price: p.price,
  //     stock: p.stock,
  //     available: p.available,
  //     categoryId: p.categoryId.id || 0,
  //     imageurls: p.images ? p.images.map(img => img.imageUrl) : [],
  //     specifications: p.specify ? [...p.specify] : [],

  //     id: p.id
  //   }
  //   this.imagePreview = p.images ? p.images.map(img => img.imageUrl) : [];



  // }



  editProduct(p: IProduct) {

  console.log("CLICKED 👉", p);

  this.isEdit = true;

  this.newProduct = {
    name: p?.name || '',
    price: p?.price || 0,
    stock: p?.stock || 0,
    available: p?.available || false,

    // 🔥 FIX (important)
    categoryId: p?.category?.id ?? p?.category ?? 0,

    imageurls: p?.images?.map(img => img.imageUrl) || [],
    specifications: p?.specify ? [...p.specify] : [],

    id: p?.id
  };

  // 🔥 VERY IMPORTANT (force UI refresh)
  this.newProduct = { ...this.newProduct };

  this.imagePreview = p?.images?.map(img => img.imageUrl) || [];

  console.log("SET 👉", this.newProduct);
}


  updateProduct() {
    if (!this.newProduct.id) return;

    this.newProduct.sellerId = this.seller.id;
    this.productService.update(this.newProduct.id, this.newProduct).subscribe({
      next: () => {
        alert("Product Update");
        this.resetForm();
        this.loadproducts();
      },
      error: err => {
        alert("Error" + (err.error || err.message || JSON.stringify(err)));
        console.error(err);

      }
    })
  }

  deleteProduct(id: number) {
    if (!id) {
      alert("Invalid Product Id");
      return;
    }
    if (!confirm("Are you sure you want to delete this product")) return;

    this.productService.delete(id).subscribe({
      next: () => {
        alert("Product Deleted");
        this.resetForm();
        this.loadproducts();
      },
      error: err => {
        console.error(err);
        alert("Delete Failed : Product Not Found Or Server Error");
      }
    })



  }




  resetForm() {
    this.isEdit = false;
    this.newProduct = this.getEmptyProduct();

    this.imagePreview = [];
  }
}
