import { Component } from '@angular/core';
import { AdminService, IAdmin } from '../../../services/admin.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-adminlogin',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './adminlogin.component.html',
  styleUrl: './adminlogin.component.css'
})
export class AdminloginComponent {
  loginRequest : IAdmin ={
    username: '',
    password: ''

  }

  message = '';
  isLoading = false;

  constructor(private adminService: AdminService , private router: Router) {}

  login() {
    this.isLoading = true;
    this.adminService.login(this.loginRequest).subscribe({
      next:(res:any) => {
        this.isLoading = false;
        alert("Login Successful");
        localStorage.setItem('admin',JSON.stringify(res));
        this.router.navigate(['/admin/dashboard']);
      },
      error:(err) => {
        this.isLoading = false;
        this.message = "Invalid username password";
        console.error("Login Failed",err);
      }
    })
  }

}
