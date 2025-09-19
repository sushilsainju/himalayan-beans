import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Himalayan Dark Roast' })
  name: string;

  @ApiProperty({ example: 'Hand-picked specialty coffee', required: false })
  description?: string;

  @ApiProperty({ example: 18.5 })
  price: number;

  @ApiProperty({
    example: 'https://example.com/dark-roast.jpg',
    required: false,
  })
  imageUrl?: string;
}
