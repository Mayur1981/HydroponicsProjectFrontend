import { Routes } from '@angular/router';
import { UserLayoutComponent } from './layout/user-layout/user-layout.component';
import { CustomerLayoutComponent } from './layout/customer-layout/customer-layout.component';
import { customerAuthGuard } from './guard/customer-auth.guard';


import { AdminloginComponent } from './components/admin/adminlogin/adminlogin.component';
import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';
import { adminauthGuard } from './guard/adminauth.guard';
import { SellerLayoutComponent } from './layout/seller-layout/seller-layout.component';


export const routes: Routes = [
     {
        path:'',
        component:UserLayoutComponent,
        children:[
            {path:'',loadComponent:()=>import('./components/user/home/home.component').then(m=>m.HomeComponent)},
            {path:'enquiry',loadComponent:()=>import('./components/user/enquiry/enquiry.component').then(n=>n.EnquiryComponent)},
            {path:'signUp',loadComponent:()=>import('./components/user/customer/customer.component').then(m=>m.CustomerComponent)},
            {path:'login',loadComponent:()=> import('./components/user/login/login.component').then(m=>m.LoginComponent)},
            {path:'about',loadComponent:()=>import('./components/user/about/about.component').then(m=>m.AboutComponent)},
            {path:'signupseller',loadComponent:()=>import('./components/user/seller/seller.component').then(m=>m.SellerComponent)},
            {path:'logincustomer',loadComponent:()=>import('./components/user/login/login.component').then(m=>m.LoginComponent)},   
            {path:'loginseller',loadComponent:()=>import('./components/user/login/login.component').then(m=>m.LoginComponent)},
            {path:'product',loadComponent:()=>import('./components/user/product-list/product-list.component').then(m=>m.ProductListComponent)}
        ]
    },
    {
        path:'customer',
        component:CustomerLayoutComponent,
        canActivate:[customerAuthGuard],
        children:[
            {path:'home',loadComponent:()=>import('./components/customer/home/home.component').then(m=>m.HomeComponent)},
            {path:'feedback',loadComponent:()=>import('./components/customer/feedback/feedback.component').then(m=>m.FeedbackComponent)}
        ]
    },


    {
        path:'admin/login',
        component:AdminloginComponent
    },

    {
        path:'admin',
        component:AdminLayoutComponent,
        canActivate:[adminauthGuard],
        children :[

            {path:'dashboard',loadComponent:()=>import('./components/admin/dashboard/dashboard.component').then(m=>m.DashboardComponent)},
            {path:'category',loadComponent:()=>import('./components/admin/category/category.component').then(m=>m.CategoryComponent)},
            
        ]
    },

    {
        path:'seller',
        component:SellerLayoutComponent,
            children:[
                {path:'home',loadComponent:()=>import('./components/seller/home/home.component').then(m=>m.HomeComponent)}, 
                {path:'addproduct',loadComponent:()=>import('./components/seller/product/product.component').then(m=>m.ProductComponent)}        
            ]
    }
];
