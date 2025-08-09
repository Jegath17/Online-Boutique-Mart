import { Component, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgModel } from '@angular/forms';


@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'], 
  encapsulation: ViewEncapsulation.None,
  imports: [ReactiveFormsModule, FormsModule, CommonModule]
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router) {
    this.loginForm = this.fb.group({
      uname: ['', Validators.required],
      pwd: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      console.log("Form is invalid");
      return;
    }

    this.http.post<any>('http://localhost:5000/login', this.loginForm.value).subscribe({
      next: (data) => {
        console.log("Login response:", data);
        
        
        localStorage.setItem('uname', this.loginForm.value.uname);

        this.router.navigate(['/welcomelogin']);
      },
      error: (err) => {
        console.error("Error response:", err);
        alert(err.error.message || "An error occurred during login.");
      }
    });
}
}