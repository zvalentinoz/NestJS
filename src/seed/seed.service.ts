import { Injectable } from '@nestjs/common';
import { CARS_SEED } from './data/cars.seed';
import { CarsService } from '../cars/cars.service';
import { BrandsService } from 'src/brands/brands.service';
import { BRAND_SEED } from './data/brands.seed';


@Injectable()
export class SeedService {
 
 constructor( private readonly carsService:CarsService , private readonly brandsService:BrandsService ) {
  
 }

  populateDB() {

    // CARS_SEED
    // BRAND_SEED
    
      this.brandsService.fillBrandsWithSeedData(BRAND_SEED);
      this.carsService.fillCarsWithSeedData( CARS_SEED );
    return "datos correctos";
  }


}
