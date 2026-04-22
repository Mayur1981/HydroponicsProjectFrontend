import { Component } from '@angular/core';
import { CustomerService, ICustomer } from '../../../services/customer-service.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-seller',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './seller.component.html',
  styleUrl: './seller.component.css'
})
export class SellerComponent {

  seller:ICustomer={
      usertype:'seller',
      name:'',
      address:'',
      city:'',
      contact:0,
      email:'',
      password:''
    }
  
    error='';
  
    constructor(private service:CustomerService,private router:Router) {
    }

    showPassword: boolean = false;

togglePassword() {
  this.showPassword = !this.showPassword;
}
  
    save(){
       this.service.register(this.seller).subscribe({
        next:(res:ICustomer)=>{
            alert("Seller Resgisted Successfully...!!!");
            this.router.navigate(['/seller/home']);
        },
        error:(err)=>{
         this.error = err.error||err.message ||  "Resgitrration Failed";
         console.error("Error while regsiter",err);
        }
       })
    }
}
