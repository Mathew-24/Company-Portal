
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class AboutComponent {
  showMore = false;
  clickCount = 0;
  lastKey = '';
  toggleMore() { this.showMore = !this.showMore; }
  incrementClicks() { this.clickCount++; }
  captureKey(event: KeyboardEvent) { this.lastKey = event.key; }
}
``
