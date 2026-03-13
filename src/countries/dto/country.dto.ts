import { ApiProperty } from '@nestjs/swagger';

export class CountryDto {
    @ApiProperty({ description: 'Nom du pays' })
    name: string;

    @ApiProperty({ description: 'Population du pays' })
    population: number;

    @ApiProperty({ description: 'Capitale du pays' })
    capital: string;

    @ApiProperty({ description: 'Région du pays' })
    region: string;
}