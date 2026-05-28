// Modelo que representa un espacio académico disponible para reserva
export interface Espacio {
  id: number;
  nombre: string;
  tipo: string;         // Aula, Laboratorio, Auditorio, etc.
  capacidad: number;
  disponible: boolean;
  ubicacion: string;    // Atributo agregado: ubicación física del espacio
  imagen: string;       // URL o ruta de imagen representativa
}

// Modelo para la reserva de un espacio
export interface Reserva {
  espacio: Espacio;
  responsable: string;
  fecha: string;
  hora: string;
  carrera: string;      // Carrera solicitante
}
