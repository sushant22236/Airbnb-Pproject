import express from 'express';
import { createHotelHandler, getAllHotelHandler, getHotelByIdHandler, deleteHotelHandler } from '../../controllers/hotel.controllers';
import { validateRequestBody } from '../../validators';
import { hotelSchema } from '../../validators/hotel.validator';

const hotelRouter = express.Router();

hotelRouter.post('/', validateRequestBody(hotelSchema), createHotelHandler);
hotelRouter.get('/:id', getHotelByIdHandler);
hotelRouter.get('/', getAllHotelHandler);
hotelRouter.delete('/:id', deleteHotelHandler);

export default hotelRouter;
