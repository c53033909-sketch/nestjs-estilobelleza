import {
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateCitaDto {
  @IsInt()
  @Min(1)
  clienteId: number;

  @IsInt()
  @Min(1)
  servicioId: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  estilistaId?: number;

  @IsString()
  @IsNotEmpty()
  fechaHora: string;

  @IsOptional()
  @IsIn(['pendiente', 'confirmada', 'completada', 'cancelada'])
  estado?: 'pendiente' | 'confirmada' | 'completada' | 'cancelada';

  @IsOptional()
  @IsString()
  observaciones?: string;
}
