
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  name = '';
  email = '';
  subject = '';
  message = '';

  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  private messageTimeout?: ReturnType<typeof setTimeout>;

  constructor(private cdr: ChangeDetectorRef) {}


  // Allow letters only in Name and Subject fields
  allowLettersOnly(
    event: Event,
    field: 'name' | 'subject'
  ): void {

    const input = event.target as HTMLInputElement;

    const cleaned = field === 'name'
      ? input.value.replace(/[^a-zA-Z]/g, '')
      : input.value.replace(/[^a-zA-Z ]/g, '');

    input.value = cleaned;
    this[field] = cleaned;
  }


  // Remove numbers from Email field
 removeEmailNumbersAndSpaces(event: Event): void {
  const input = event.target as HTMLInputElement;

  const cleaned = input.value.replace(/[0-9\s]/g, '');

  input.value = cleaned;
  this.email = cleaned;
}


  // Submit Contact Form
  async onSubmit(contactForm: NgForm): Promise<void> {

    if (this.isSubmitting || contactForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.cdr.detectChanges();

    if (this.messageTimeout) {
      clearTimeout(this.messageTimeout);
    }

    try {

      const response = await fetch(
        'https://formspree.io/f/xzegydqj',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: this.name,
            email: this.email,
            _subject: this.subject,
            message: this.message
          })
        }
      );

      if (!response.ok) {
        throw new Error('Form submission failed');
      }

      // Reset form fields
      contactForm.resetForm();

      this.successMessage =
        'Thank you! Your message has been sent successfully.';

      // Automatically hide success message
      this.messageTimeout = setTimeout(() => {

        this.successMessage = '';
        this.cdr.detectChanges();

      }, 5000);

    } catch (error) {

      console.error('Contact form error:', error);

      this.errorMessage =
        'Unable to send your message. Please try again.';

      // Automatically hide error message
      this.messageTimeout = setTimeout(() => {

        this.errorMessage = '';
        this.cdr.detectChanges();

      }, 5000);

    } finally {

      // Restore button state
      this.isSubmitting = false;

      this.cdr.detectChanges();
    }
  }
}
