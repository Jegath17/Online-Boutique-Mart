

import { Component, NgModule } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.component.html',
  imports:[CommonModule, FormsModule],

  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  user = {
    uname: '',
    pwd: '',
    email: '',
    dob: '',
    phone: '',
    address: '',
    terms: false
  };

  maxDob: string;
  

  constructor(private http: HttpClient, private router: Router) {
    
    const today = new Date();
    today.setFullYear(today.getFullYear() - 13);
    this.maxDob = today.toISOString().split('T')[0];
  }

  onSubmit() {
    
    const phonePattern = /^\d{10}$/;
    if (!phonePattern.test(this.user.phone)) {
        alert('Please enter a valid 10-digit phone number.');
        return;
    }
    
    


    const birthDate = new Date(this.user.dob);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (age < 13 || (age === 13 && monthDiff < 0)) {
        alert('You must be at least 13 years old.');
        return;
    }

    
    this.http.post('http://localhost:5000/register', this.user, { withCredentials: true }).subscribe({
        next: (response: any) => {
            alert(response.msg);
            if (response.msg === 'Registration successful') {
              localStorage.setItem('uname', this.user.uname);
              localStorage.setItem('email', this.user.email);
              localStorage.setItem('phone', this.user.phone);
              localStorage.setItem('address', this.user.address);
                this.router.navigate(['/login']);
            }
        },
        error: (error) => {
            console.error('Registration error:', error);
            alert('Error: ' + (error.error?.msg || 'Registration failed'));
        }
    });
  }

  
}
