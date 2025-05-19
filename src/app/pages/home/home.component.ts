import { Component, Inject, PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})

export class HomeComponent {
  title = 'portfolio';
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}
  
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