import { Routes } from '@angular/router';
import { MercadoComponent } from './mercado/mercado';

export const routes: Routes = [
  // Definimos la ruta raíz pero no le asignamos un componente 
  // que "pise" el diseño de tu app.html
  { path: '', children: [] }, 
  { path: 'mercado', component: MercadoComponent }
];