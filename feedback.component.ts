import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-feedback',
  standalone: false,
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.css'
})
export class FeedbackComponent {
  constructor(private router: Router) {}

  name: string = '';
  email: string = '';
  message: string = '';
  rating: number = 0;
  showPopup: boolean = false;

  submitFeedback() {
    if (this.name && this.email && this.message && this.rating) {
     
      this.showPopup = true; 
      this.resetForm();
    } else {
      alert('Please fill in all fields and provide a rating.');
    }
  }

  resetForm() {
    this.name = '';
    this.email = '';
    this.message = '';
    this.rating = 0;
  }

  closePopup() {
    this.showPopup = false;
  }
  goBackToHome() {
    this.router.navigate(['/mainfront']); 
  }

}


