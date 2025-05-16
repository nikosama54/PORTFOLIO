import { Component, HostListener } from '@angular/core';
import {
  LucideAngularModule, Home, Folder, User, Mail, ChevronDown, ChevronUp, Menu
} from 'lucide-angular';
import { isPlatformBrowser, NgClass } from '@angular/common';
import { Inject, PLATFORM_ID } from '@angular/core';


@Component({
  selector: 'app-navbar',
  imports: [LucideAngularModule, NgClass],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  isScrolling = false;
  private scrollTimeout: any;
  readonly Home = Home;
  readonly Folder = Folder;
  readonly User = User;
  readonly Mail = Mail;
  readonly ArrowDown = ChevronDown;
  readonly ArrowUp = ChevronUp;
  readonly sections = ['home', 'projects', 'about', 'contact'];
  currentSectionIndex = 0;
  readonly Menu = Menu;
  showMenu = false;
  activeSection = 'home'; // por defecto

  toggleMenu() {
    this.showMenu = !this.showMenu;
  }
  closeMenu() {
    this.showMenu = false;
  }
  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }
  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.addEventListener('scroll', this.handleScroll.bind(this));
    }
  }
  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('scroll', this.handleScroll.bind(this));
    }
  }

  @HostListener('window:scroll', [])
  onScroll(): void {
    for (let i = 0; i < this.sections.length; i++) {
      const section = document.getElementById(this.sections[i]);
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
          this.currentSectionIndex = i;
          break;
        }
      }
    }
  }

  ngAfterViewInit() {
  if (isPlatformBrowser(this.platformId)) {
    const options = {
      root: null,
      rootMargin: '-100px 0px -60% 0px', // top, right, bottom, left
      threshold: 0.1, // Detecta cuando al menos el 20% de la sección entra en pantalla
    };

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          this.activeSection = entry.target.id;
        }
      }
    }, options);

    this.sections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) {
        observer.observe(section);
      }
    });
  }
}

  scrollToNextSection(): void {

    const isLastSection = this.currentSectionIndex === this.sections.length - 1;
    const targetId = isLastSection ? this.sections[0] : this.sections[this.currentSectionIndex + 1];
    const targetSection = document.getElementById(targetId);

    targetSection?.scrollIntoView({ behavior: 'smooth' });
  }
  handleScroll(): void {
    this.isScrolling = true;
    clearTimeout(this.scrollTimeout);

    this.scrollTimeout = setTimeout(() => {
      this.isScrolling = false;
    }, 200); // tiempo en milisegundos tras dejar de hacer scroll
  }

}
