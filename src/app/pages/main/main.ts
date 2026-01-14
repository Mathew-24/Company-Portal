
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // provides NgIf, pipes, etc.

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './main.html',
  styleUrls: ['./main.css']
})
export class MainComponent {
  companyName = 'Mathew Ventures';
  tagline = 'Building partnerships that last.';
  logoUrl = 'https://www.istockphoto.com/photos/coconut-tree-and-a-white-sand-beach';
  launchYear = 2015;
  users = 12874;
  isHiring = true;
  accentColor = '#2563eb';

  get yearsActive(): number {
    const now = new Date().getFullYear();
    return now - this.launchYear;
  }
}
