import { Component, HostListener,ViewEncapsulation  } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
    encapsulation: ViewEncapsulation.None
})
export class Home {
  menuOpen = false;
  navScrolled = false;
  activeServiceIndex: number | null = 0;

  services = [
    {
      title: 'Accounts Receivable',
      subtitle: 'Efficiently Collecting Every Dollar Billed',
      description: 'Well-versed in multiple billing software, as well as telehealth billing, our team assists in overseeing a variety of Accounts Receivable tasks.',
      
    },
    {
      title: 'Accounts Payable',
      subtitle: 'Efficiently Managing Facilitation of Payments',
      description: 'Our robust AP approval process allows us to gather, analyze and review each invoice to ensure accuracy and approval through our streamlined workflow.',
      
    },
    {
      title: 'Payroll',
      subtitle: 'Efficiently Assuming all Details of Payroll',
      description: 'We manage payroll, overseeing staff payments, providing employee gross earnings, payroll deductions & net pay, and the facility\'s payroll tax liability.',
     
    }
  ];

  features = [
    'Boutique Style Financial Healthcare Management',
    '24/7 Accessible Communication',
    'Tailored Services to Your Systems',
    'Multiple Billing Software Expertise',
    'Telehealth Billing Specialists'
  ];

  ngAfterViewInit() {
    // Scroll animations for fade-in elements
    const elements = document.querySelectorAll('.fade-in, .fade-in-up');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    elements.forEach(el => observer.observe(el));
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.navScrolled = window.scrollY > 50;

    // Parallax effect
    const parallaxEl = document.querySelector('.parallax') as HTMLElement;
    if (parallaxEl) {
      const offset = window.scrollY * 0.15;
      parallaxEl.style.transform = `translateY(${offset}px)`;
    }

    // Stats counter animation
    const stats = document.querySelectorAll('.stat-card h3');
    stats.forEach(stat => {
      const rect = stat.getBoundingClientRect();
      if (rect.top < window.innerHeight - 60 && !stat.classList.contains('done')) {
        stat.classList.add('done');
        this.animateCounter(stat);
      }
    });
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  setActiveService(index: number | null) {
    this.activeServiceIndex = index;
  }

  animateCounter(element: Element) {
    const target = Number((element as HTMLElement).innerText.replace(/\D/g, ''));
    let current = 0;
    const interval = setInterval(() => {
      current += Math.ceil(target / 60);
      if (current >= target) {
        element.textContent = target.toString() + '+';
        clearInterval(interval);
      } else {
        element.textContent = current.toString() + '+';
      }
    }, 20);
  }
}
