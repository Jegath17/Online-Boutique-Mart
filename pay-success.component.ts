import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-pay-success',
  standalone: false,
  templateUrl: './pay-success.component.html',
  styleUrls: ['./pay-success.component.css'] 
})
export class PaySuccessComponent {
  constructor(private router: Router) {}

  goBackToHome() {
    this.router.navigate(['/Mainfront']); 
  }
  feedback() {
    this.router.navigate(['/feedback']); 
  }
  receipt() {
    this.router.navigate(['/receipt']); 
  }
}
