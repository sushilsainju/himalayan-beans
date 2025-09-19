import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('products')
export class Product {
  @ApiProperty({ description: 'Unique identifier', example: 'uuid' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ example: 'Himalayan Dark Roast' })
  @Column()
  name: string;

  @ApiProperty({ example: 'Hand-picked coffee from Nepal', required: false })
  @Column({ nullable: true })
  description: string;

  @ApiProperty({ example: 18.5 })
  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @ApiProperty({
    example: 'https://example.com/dark-roast.jpg',
    required: false,
  })
  @Column({ nullable: true })
  imageUrl: string;

  @ApiProperty({ example: true })
  @Column({ default: true })
  active: boolean;
}
