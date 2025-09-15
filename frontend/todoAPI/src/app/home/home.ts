import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, RouterOutlet, CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
  isDarkMode: boolean = false;

  ngOnInit() {
    this.loadTheme();
  }

  loadTheme(): void {
  if (typeof window !== 'undefined' && window.localStorage) {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      this.isDarkMode = true;
      document.body.classList.add('dark-mode');
    } else {
      this.isDarkMode = false;
      document.body.classList.remove('dark-mode');
    }
  }
}

toggleTheme(): void {
  this.isDarkMode = !this.isDarkMode;

  if (typeof window !== 'undefined' && window.localStorage) {
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
  }

  document.body.classList.toggle('dark-mode', this.isDarkMode);
}
}
