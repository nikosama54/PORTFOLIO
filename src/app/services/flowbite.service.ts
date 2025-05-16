import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import * as AOS from 'aos';
@Injectable({
  providedIn: 'root',
})
export class FlowbiteService {
  constructor(@Inject(PLATFORM_ID) private platformId: any) {}

  async loadFlowbite() {
    if (!isPlatformBrowser(this.platformId)) return;

    const flowbite = await import('flowbite');
    // aquí ya tienes flowbite disponible si quieres usarlo

    
  }
}
