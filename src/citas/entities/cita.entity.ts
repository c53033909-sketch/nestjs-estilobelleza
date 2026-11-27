export class Cita {
  id: number;
  clienteId: number;
  servicioId: number;
  estilistaId?: number;
  fechaHora: string;
  estado: 'pendiente' | 'confirmada' | 'completada' | 'cancelada';
  observaciones?: string;
}