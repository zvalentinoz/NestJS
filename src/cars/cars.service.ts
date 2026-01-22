import { Injectable , NotFoundException } from '@nestjs/common';
import { Car } from './interfaces/car.interface';
import { v4 as uuidv4} from 'uuid';
import { CreateCarDTO , UpdateCarDTO } from '../cars/dto'

@Injectable()
export class CarsService {


    private cars: Car[] =  [{ 
        id: uuidv4() ,
        brand: 'Toyota',
        model: 'Corolla',
        
    },
    { 
        id: uuidv4(),
        brand: 'Ford',
        model: 'Mustang',
        
    },
    { 
        id: uuidv4(),
        brand: 'BMW',
        model: 'X5',
        
    },
    
      ];

  findAllCars(){ 
    return this.cars;
  }

  findById(id:string){ 
    const car = this.cars.find(cars => cars.id === id);

     if(!car){ 
      throw new NotFoundException(`Car with id ${id} not found`);
     }
  
    return car;
  }

  create( createCarDto:CreateCarDTO){ 
    const newCar:Car = { 
      id: uuidv4(),
      model: createCarDto.model,
      brand: createCarDto.brand,

    }
      this.cars.push( newCar );

    return newCar;
  }

   updateCar( id:string, updateCarDto:UpdateCarDTO ){ 
     let carId = this.findById(id);
    

     this.cars = this.cars.map( car => { 
        if(car.id === id){ 
          carId = { 
           ...carId , ...updateCarDto , id
          }
            return carId;
        }
        return car;
     });
      return carId;
   }

   deleteCar(id:string){ 
    const car = this.findById(id);
    this.cars = this.cars.filter( car => car.id !== id );
   }


   fillCarsWithSeedData( cars: Car[] ){ 
    this.cars = cars;
   }

}
