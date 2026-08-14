import { ApiProperty } from '@nestjs/swagger';

export class CountryDto {
  @ApiProperty({ description: 'Nom du pays' })
  name: string | undefined;

  @ApiProperty({ description: 'Population du pays' })
  population: number| undefined;

  @ApiProperty({ description: 'Capitale du pays' })
  capital: string| undefined;

  @ApiProperty({ description: 'Région du pays' })
  region: string| undefined;

  @ApiProperty({
    description: 'Coordonnées géographiques [latitude, longitude]',
    example: [46.6, 1.8],
  })
  latlng: [number, number] | undefined;
}