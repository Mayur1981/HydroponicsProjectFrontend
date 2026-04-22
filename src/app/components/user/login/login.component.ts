import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CustomerService, ILogin } from '../../../services/customer-service.service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  viewMode: 'login' | 'selectRole' = 'login';

  loginRequest: ILogin = {
    email: '',
    password: ''
  }
  error = '';

  constructor(private service: CustomerService, private router: Router) { }

  login() {
    this.service.login(this.loginRequest).subscribe({
      next: (res: any) => {
        alert('login successful');

        if (res.usertype === 'customer') {
          localStorage.setItem('customer', JSON.stringify(res));
          this.router.navigate(['/customer/home']);
        } else if (res.usertype === 'seller') {
          localStorage.setItem('seller', JSON.stringify(res));
          this.router.navigate(['/seller/home']);
        } else {
          this.router.navigate(['/home']);
        }


        // if (res.usertype?.toLowerCase() === 'customer') {
        //   localStorage.setItem('customer', JSON.stringify(res));
        //   this.router.navigate(['/customer/home']);
        // }
        // else if (res.usertype?.toLowerCase() === 'seller') {
        //   localStorage.setItem('seller', JSON.stringify(res));
        //   this.router.navigate(['/seller/home']);
        // }
      },
      error: (err) => {
        alert('login failed: ' + err.message || err.error);
      }
    })
  }

  goToCustomer() {
    this.router.navigate(['/signUp']);
  }

  goToSeller() {
    this.router.navigate(['/signupseller']);
  }

}
