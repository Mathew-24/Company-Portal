
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface JoinFormModel {
  name: string;
  email: string;
  role: string;
  newsletter: boolean;
}

@Component({
  selector: 'app-join-us',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './join-us.html',
  styleUrls: ['./join-us.css']
})
export class JoinUsComponent {
  model: JoinFormModel = { name: '', email: '', role: 'Partner', newsletter: true };
  submitted = false;
  submit() { this.submitted = true; }
  reset() { this.model = { name: '', email: '', role: 'Partner', newsletter: true }; this.submitted = false; }
}
