import { ApiProperty } from '@nestjs/swagger'
import {
  IsInt,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  Min,
} from 'class-validator'

export class UpdateTimeBlockPresetRequest {
  @ApiProperty({ example: 'Foco', maxLength: 120 })
  @IsString()
  @MaxLength(120)
  title: string

  @ApiProperty({ example: 50, minimum: 1 })
  @IsInt()
  @Min(1)
  durationMinutes: number

  @ApiProperty({ example: 10, minimum: 0 })
  @IsInt()
  @Min(0)
  leadMinutes: number

  @ApiProperty({ example: '#FF0000', nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(7)
  @Matches(/^#[0-9A-Fa-f]{6}$/)
  color?: string | null
}
