import { Controller, Get, Param , ParseIntPipe , Post , Delete , Patch ,Body , ParseUUIDPipe , UsePipes , ValidationPipe } from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDTO } from './dto/create-car.dto';
import { UpdateCarDTO } from './dto/update-car.dto';

@Controller('cars')
export class CarsController {
    
   constructor(private readonly carService:CarsService){

   }

    @Get()
    getAllCars(){ 
        return this.carService.findAllCars();
    }

    @Get(':id')
    getCarsById( @Param ('id' , new ParseUUIDPipe({version: '4' }) )  id:string){ 
        console.log( {id} );

    
        return this.carService.findById(id);
        
    }

    @Post()

    createCar ( @Body() createCarDto: CreateCarDTO ){ 
      return this.carService.create( createCarDto );
    }


     @Patch(':id')
    updateCar (
     @Param("id" , ParseUUIDPipe)  id:string  ,
     @Body() updateCarDto: UpdateCarDTO 
    ){

      return this.carService.updateCar( id , updateCarDto);
    }

      @Delete(':id')
    deleteCar ( @Param('id' , ParseIntPipe) id:string ){ 
      return this.carService.deleteCar(id);
    }

}
