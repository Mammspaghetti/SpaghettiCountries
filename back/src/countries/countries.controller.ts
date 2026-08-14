import { Controller, Get, Param } from '@nestjs/common';
import { CountriesService } from './countries.service';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { CountryDto } from './dto/country.dto';

@ApiTags('countries') // Regroupe les routes dans Swagger
@Controller('countries')
export class CountriesController {
    constructor(private readonly countriesService: CountriesService) {}

    // Liste de tous les pays
    @Get()
    @ApiOperation({ summary: 'Récupérer la liste des pays' })
    @ApiResponse({
    status: 200,
    description: 'Liste des pays',
    type: [CountryDto],
    })
    async getCountries() {
    return this.countriesService.getAllCountries();
    }

    @Get('formatted')
    @ApiOperation({ summary: 'Récupérer la liste des pays formatée' })
    @ApiResponse({
    status: 200,
    description: 'Liste des pays formatée',
    type: [CountryDto],
    })
    async getFormattedCountries(): Promise<CountryDto[]> {
    return this.countriesService.setAllCountries();
    }

    // Informations d'un pays par nom
    @Get(':name')
    @ApiOperation({ summary: 'Récupérer les informations d\'un pays' })
    @ApiParam({ name: 'name', required: true, description: 'Nom du pays' })
    @ApiResponse({ status: 200, description: 'Info Pays', type: CountryDto })
    async getCountry(@Param('name') name: string): Promise<CountryDto> {
        return this.countriesService.getCountryByName(name);
    }

    @Get('continent/:continent')
    @ApiOperation({ summary: 'Récupérer les pays du continent' })
    @ApiParam({ name: 'continent', required: true, description: 'Nom du continent' })
    @ApiResponse({ status: 200, description: 'Liste des pays', type: [CountryDto] })
    async getCountriesByContinent(@Param('continent') continent: string): Promise<CountryDto[]> {
        return this.countriesService.getCountriesByContinent(continent);
    }

    @Get('continent/:continent/population')
    @ApiOperation({ summary: 'Population totale du continent' })
    @ApiParam({ name: 'continent', required: true })
    async getPopulation(@Param('continent') continent: string) {
        return { continent, population: await this.countriesService.getPopulationByContinent(continent) };
    }

    
}