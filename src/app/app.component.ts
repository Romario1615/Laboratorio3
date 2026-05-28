import { Component } from '@angular/core';
import { ListaEspaciosComponent } from './components/lista-espacios/lista-espacios.component';
import { ResumenReservaComponent } from './components/resumen-reserva/resumen-reserva.component';

@Component({
  selector: 'app-root',
  // Integra los dos componentes principales de la aplicación
  imports: [ListaEspaciosComponent, ResumenReservaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  titulo = 'Sistema de Gestión de Reservas Académicas';
}
