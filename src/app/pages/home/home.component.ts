import { AfterViewInit, Component, Inject, PLATFORM_ID } from '@angular/core';
import { FlowbiteService } from '../../services/flowbite.service';
import * as AOS from 'aos';
import { isPlatformBrowser } from '@angular/common';
@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})

export class HomeComponent implements AfterViewInit {
  title = 'portfolio';
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      AOS.init({ duration: 800 });
    }
  }
 
  
  mostrarToast = false;
timeoutToast: any;

copiarCorreo(emailElement: HTMLElement) {
  const correo = emailElement.textContent?.trim();
  if (correo) {
    navigator.clipboard.writeText(correo).then(() => {
      this.mostrarToast = true;

      // Cierra el toast automáticamente después de 3 segundos
      clearTimeout(this.timeoutToast);
      this.timeoutToast = setTimeout(() => {
        this.mostrarToast = false;
      }, 3000);
    }).catch(err => {
      console.error('Error al copiar el correo:', err);
    });
  }
}

cerrarToast() {
  this.mostrarToast = false;
  clearTimeout(this.timeoutToast);
}

}