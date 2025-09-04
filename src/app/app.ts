import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
   standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  faqs = [
    {
      question: 'How much do your services cost?',
      answer: `We specialize in comprehensive marketing solutions including brand strategy, digital advertising, social media management, content creation, and performance analytics. Our goal is to craft campaigns that not only increase visibility but also drive measurable growth for your business.`,
      open: true
    },
    {
      question: 'Do I need to sign a long-term contract?',
      answer: 'No, we offer flexible engagement models including short-term and project-based contracts.',
      open: false
    },
    {
      question: 'Can I track the progress of my campaigns?',
      answer: 'Yes, we provide regular performance reports and real-time analytics dashboards.',
      open: false
    },
    {
      question: 'Do you offer ongoing support after the campaign launch?',
      answer: 'Absolutely! We offer continued support and optimization services after launch.',
      open: false
    }
  ];

   toggleFaq(index: number): void {
    this.faqs[index].open = !this.faqs[index].open;
  }

}
