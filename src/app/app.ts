import { Component, signal } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // Agrega CommonModule si usas versiones antiguas, pero con @if no hace falta
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  nombreUsuario = 'Jasmar Chirino';
  segundoUsuario = 'Carlos Chirinos'; 
  tercerUsuario = 'Luis Gañan'; 
  enInicio = signal(true);

  constructor(private router: Router) {
  // Verificación inicial apenas carga la app
  this.enInicio.set(this.router.url === '/');

  // Verificación para los siguientes cambios de ruta
  this.router.events.pipe(
    filter(event => event instanceof NavigationEnd)
  ).subscribe(() => {
    this.enInicio.set(this.router.url === '/');
  });
  }

  irAlMercado() {
    this.router.navigate(['/mercado']);
  }
}