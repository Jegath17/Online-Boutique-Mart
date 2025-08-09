import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  
  currentTime: string = '';
  dynamicText: string = "Welcome to Velvet Halo Boutique!";
  slideIndex: number = 0;

  ngOnInit() {
    this.updateTime();
    setInterval(() => this.updateTime(), 1000);
    this.showSlides();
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


}

