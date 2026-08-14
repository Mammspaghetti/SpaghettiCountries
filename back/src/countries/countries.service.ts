import { Injectable } from '@nestjs/common';
import fetch from 'node-fetch';
import { CountryDto } from './dto/country.dto';


@Injectable()
export class CountriesService {
    async getAllCountries() {
        const response = await fetch(
        'https://countries.dev/countries?full=true',
        );

        if (!response.ok) {
        throw new Error(
            `Countries API error: ${response.status}`,
        );
        }

        return response.json();
    }

    async setAllCountries(): Promise<CountryDto[]> {
        const response = await fetch(
            'https://countries.dev/countries?full=true',
        );

        if (!response.ok) {
            throw new Error(
            `Countries API error: ${response.status}`,
            );
        }

        const data = await response.json();

        return data.map((country: any) => ({
            name: country.name,
            flag: country.flags.svg,
            population: country.population,
            capital: country.capital,
            region: country.region,
            latlng: country.latlng,
        }));
    }

    async getCountryByName(name: string) {
        const response = await fetch(
            `https://countries.dev/countries/name/${encodeURIComponent(name)}`,
        );

        if (!response.ok) {
            throw new Error(`Country ${name} not found`);
        }

        return response.json();
    }

    
    async getCountriesByContinent(region: string) {
        const response = await fetch(
            `https://countries.dev/countries/region/${encodeURIComponent(region)}`,
        );

        if (!response.ok) {
            throw new Error(`Continent ${region} not found`);
        }

        return response.json();
    }

    async getPopulationByContinent(region: string) {
        const response = await fetch(
            `https://countries.dev/countries/region/${encodeURIComponent(region)}`,
        );

        if (!response.ok) {
            throw new Error(`Region ${region} not found`);
        }

        const data = await response.json();

        const totalPopulation = data.reduce(
            (total, country) => total + country.population,
            0,
        );

        return totalPopulation;
    }
}