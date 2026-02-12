import { Component, signal, OnDestroy } from '@angular/core'; // Añadimos OnDestroy
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router'; // 1. Importar el Router

@Component({
  selector: 'app-mercado',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mercado.html',
  styleUrl: './mercado.css'
})
export class MercadoComponent {
  criptos = signal([
    { id: 1, nombre: 'Bitcoin', precio: 50000, umbral: 55000 },
    { id: 2, nombre: 'Ethereum', precio: 3000, umbral: 3500 },
    { id: 3, nombre: 'Solana', precio: 150, umbral: 180 },
    { id: 4, nombre: 'Cardano', precio: 0.5, umbral: 0.8 },
    { id: 5, nombre: 'Polkadot', precio: 7, umbral: 10 }
  ]);

  // Inyectamos el router en el constructor
  constructor(private router: Router) {
    setInterval(() => {
      this.criptos.update(lista => 
        lista.map(c => ({
          ...c,
          precio: c.precio + (Math.random() * 10 - 5) 
        }))
      );
    }, 200);
  }

  // 2. Función para regresar al inicio
  irAlInicio() {
    this.router.navigate(['/']);
  }
}