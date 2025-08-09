import { Component, OnInit } from '@angular/core';
import {Router } from '@angular/router';

@Component({
  selector: 'app-mainfront',
  standalone: false,
  templateUrl: './mainfront.component.html',
  styleUrls: ['./mainfront.component.css'],
})
export class MainfrontComponent implements OnInit {

  constructor( private router: Router) {}
  currentTime: string = '';
  dynamicText: string = "Welcome to Velvet Halo Boutique!";
  slideIndex: number = 0;
  
  uname: string | null = ''; 
  

  ngOnInit() {
      this.updateTime();
      setInterval(() => this.updateTime(), 1000);
      this.showSlides();
      
      
      this.uname = localStorage.getItem('uname');
  }

  updateTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    this.currentTime = `${hours}:${minutes}:${seconds}`;
  }

  showSlides() {
    const slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
      slides[i].setAttribute("style", "display: none;");
    }
    this.slideIndex++;
    if (this.slideIndex > slides.length) { this.slideIndex = 1; }
    slides[this.slideIndex - 1].setAttribute("style", "display: block;");
    setTimeout(() => this.showSlides(), 2000); 
  }

  changeSlide(n: number) {
    this.slideIndex += n;
    const slides = document.getElementsByClassName("slide");
    if (this.slideIndex > slides.length) { this.slideIndex = 1; }
    if (this.slideIndex < 1) { this.slideIndex = slides.length; }
    for (let i = 0; i < slides.length; i++) {
      slides[i].setAttribute("style", "display: none;");
    }
    slides[this.slideIndex - 1].setAttribute("style", "display: block;");
  }

  myorders()
  {
    if (this.uname) {
      this.router.navigate(['transaction-history']);
    }
    else {
      alert("Please Login to view your orders...");
      this.router.navigate(['/login']);
    }
  }
  

  logout() {
    sessionStorage.removeItem('uname');
    this.router.navigate(['']);
  }
}
