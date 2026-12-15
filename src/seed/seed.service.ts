import { Injectable } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';
import { PokeResponse } from './interfaces/poke-response.interface.js';
import { InjectModel } from '@nestjs/mongoose';
import { Pokemon } from '../pokemon/entities/pokemon.entity.js';
import { Model } from 'mongoose';
import { AxiosAdapter } from '../common/adapters/axios.adapter.js';

@Injectable()
export class SeedService {


  constructor(
     @InjectModel( Pokemon.name )
      private readonly pokemonModel : Model<Pokemon>,
     private readonly http: AxiosAdapter, 
  ){}


  async executeSeed(){
    await this.pokemonModel.deleteMany({})

    const data = await this.http.get<PokeResponse>('https://pokeapi.co/api/v2/pokemon?limit=650');

    const pokemonToInsert: { name: string, no: number }[] = [];

    data.results.forEach(({name, url}) => {
      const segments = url.split('/');
      const no: number = +segments[segments.length - 2];

      pokemonToInsert.push({ name, no }) // Arreglo [{name: bulasaur, no: 1}]
    })

    // insert into pokemons (name, no)
    //  (name: bulbasour, no: 1)
    //  (name: bulbasour, no: 1)
    //  (name: bulbasour, no: 1)
    //  (name: bulbasour, no: 1)
    //  (name: bulbasour, no: 1)
    //  (name: bulbasour, no: 1)
    await this.pokemonModel.insertMany(pokemonToInsert)

    // Manera de inserción por lote mediante arreglo de promesas
    // const insertPromisesArray: Promise<CreatePokemonDto>[] = [];

    // data.results.forEach(({ name, url }) => {
    //   const segments = url.split('/');
    //   const no: number = +segments[segments.length - 2 ];
      
      
    //   insertPromisesArray.push(
    //     this.pokemonModel.create({name, no})
    //   )
    // })
    
    // await Promise.all( insertPromisesArray );

    return 'Seed Executed';
  }

}
