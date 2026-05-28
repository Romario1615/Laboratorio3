import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Espacio, Reserva } from '../../models/espacio.model';
import { ReservaServiceService } from '../../services/reserva-service.service';

@Component({
  selector: 'app-reserva-form',
  // FormsModule habilita [(ngModel)] para data binding bidireccional
  imports: [FormsModule, CommonModule],
  templateUrl: './reserva-form.component.html',
  styleUrl: './reserva-form.component.css'
})
export class ReservaFormComponent {

  // @Input: recibe el espacio seleccionado desde lista-espacios
  @Input() espacio!: Espacio;

  // @Output: emite el espacio reservado para que el padre lo marque como no disponible
  @Output() formularioCerrado = new EventEmitter<Espacio>();

  // Campos del formulario vinculados con [(ngModel)]
  responsable: string = '';
  fecha: string = '';
  hora: string = '';
  carrera: string = '';   // Campo adicional: carrera solicitante (tarea d)

  // Mensaje de alerta para validaciones
  mensajeAlerta: string = '';

  constructor(private reservaService: ReservaServiceService) {}

  // Envía la reserva al servicio si todas las validaciones pasan (tarea g)
  guardarReserva(): void {
    // Validación: responsable debe tener al menos 3 caracteres
    if (this.responsable.trim().length < 3) {
      this.mensajeAlerta = 'El responsable debe tener al menos 3 caracteres.';
      return;
    }

    // Validación: fecha no puede estar vacía
    if (!this.fecha) {
      this.mensajeAlerta = 'La fecha es obligatoria.';
      return;
    }

    // Validación: hora no puede estar vacía
    if (!this.hora) {
      this.mensajeAlerta = 'La hora es obligatoria.';
      return;
    }

    // Validación: carrera no puede estar vacía
    if (!this.carrera.trim()) {
      this.mensajeAlerta = 'La carrera solicitante es obligatoria.';
      return;
    }

    this.mensajeAlerta = '';

    // Construye el objeto Reserva y lo envía al servicio
    const reserva: Reserva = {
      espacio: this.espacio,
      responsable: this.responsable.trim(),
      fecha: this.fecha,
      hora: this.hora,
      carrera: this.carrera.trim()
    };

    this.reservaService.registrarReserva(reserva);
    this.formularioCerrado.emit(this.espacio);
  }

  // Limpia todos los campos del formulario (tarea f)
  limpiarFormulario(): void {
    this.responsable = '';
    this.fecha = '';
    this.hora = '';
    this.carrera = '';
    this.mensajeAlerta = '';
    this.reservaService.limpiarReserva();
  }
}
