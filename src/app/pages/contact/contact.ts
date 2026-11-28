import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SINGLE_BRANCH } from '../../data/menu.data';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactComponent {
  readonly branch = SINGLE_BRANCH;

  contactName = '';
  contactPhone = '';
  contactMessage = '';
  isSent = false;

  sendMessage(): void {
    if (!this.contactName.trim() || !this.contactPhone.trim()) return;
    this.isSent = true;
    setTimeout(() => {
      this.isSent = false;
      this.contactName = '';
      this.contactPhone = '';
      this.contactMessage = '';
    }, 4000);
  }
}
