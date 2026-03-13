import { Injectable } from '@nestjs/common';
import fetch from 'node-fetch';


@Injectable()
export class CountriesService {
    async getAllCountries() {
        const response = await fetch('https://restcountries.com/v3.1/all?fields=name,population,capital,region,flags,capitalInfo');
        const data = await response.json();

        return data.map((c: any) => ({
            name: c.name.common,
            population: c.population,
            capital: c.capital ? c.capital[0] : 'N/A',
            region: c.region,
            flag: c.flags?.png || c.flags?.svg || '',
            lat: c.capitalInfo?.latlng ? c.capitalInfo.latlng[0] : undefined,
            lng: c.capitalInfo?.latlng ? c.capitalInfo.latlng[1] : undefined,
        })).sort((a: any, b: any) => a.name.localeCompare(b.name));
    }

    async getCountryByName(name: string) {
        // Utilise l’endpoint name qui renvoie toutes les infos
        const response = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fullText=true`);
        
        if (!response.ok) {
            throw new Error(`Country ${name} not found`);
        }

        const data = await response.json();

        // Renvoie le premier résultat (devrait être unique avec fullText)
        const country = data[0];

        return {
            name: country.name.common,
            officialName: country.name.official,
            population: country.population,
            capital: country.capital ? country.capital[0] : 'N/A',
            region: country.region,
            subregion: country.subregion,
            languages: country.languages ? Object.values(country.languages) : [],
            // currencies: country.currencies ? Object.values(country.currencies).map(c => c.name) : [],
            flag: country.flags?.png || country.flags?.svg || '',
        };
    }

    async getCountriesByContinent(continent: string) {
        const response = await fetch(`https://restcountries.com/v3.1/region/${encodeURIComponent(continent)}?fullText=true`);
        const data = await response.json();

        return data.map((c: any) => ({
            name: c.name.common,
            population: c.population,
            capital: c.capital ? c.capital[0] : 'N/A',
            region: c.region,
        }));
    }

    async getPopulationByContinent(continent: string): Promise<number> {
        // On récupère tous les pays du continent
        const countries = await this.getCountriesByContinent(continent);

        // On fait la somme de toutes les populations
        const totalPopulation = countries.reduce((sum, country) => sum + country.population, 0);

        return totalPopulation;
    }
}