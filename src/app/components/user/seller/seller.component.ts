import { Component } from '@angular/core';
import { CustomerServiceService, ICustomer } from '../../../services/customer-service.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-seller',
  standalone: true,
  imports: [FormsModule,CommonModule],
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
  
    constructor(private service:CustomerServiceService){
    }
  
    save(){
       this.service.register(this.seller).subscribe({
        next:(res:ICustomer)=>{
            alert("Seller Resgisted Successfully...!!!");
        },
        error:(err)=>{
         this.error = err.error||err.message ||  "Resgitrration Failed";
         console.error("Error while regsiter",err);
        }
       })
    }
}
