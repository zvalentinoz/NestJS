import { Brand } from './../../brands/entities/brand.entity';
import { v4 as uuidv4 } from 'uuid';

export const BRAND_SEED: Brand[] = [ 
 { 
    id: uuidv4(),
    name: 'Corolla',
    createdAt: new Date().getTime(),
 },
 { 
    id: uuidv4(),
    name: 'jeep',
    createdAt: new Date().getTime(),
 }
 ,
 { 
   id: uuidv4(),
    name: 'honda',
    createdAt: new Date().getTime(),
 }

]