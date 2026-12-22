import logger from '../config/logger.config';
import Hotel from '../db/models/hotel';
import { createHotelDTo } from '../dtos/hotel.dto';
import { NotFoundError } from '../utils/errors/app.error';

export async function createHotel(hotelData: createHotelDTo) {
    const hotel = await Hotel.create({
        name: hotelData.name,
        address: hotelData.address,
        location: hotelData.location,
        rating: hotelData.rating,
        ratingCount: hotelData.ratingCount
    })

    logger.info(`hotel created ${hotel.id}`)

    return hotel;
}

export async function getHotelById(id: number) {
    const hotel = await Hotel.findByPk(id);

    if (!hotel) {
        logger.error(`hotel not found ${id}`);
        throw new NotFoundError(`hotel with id ${id} not found`);
    }

    logger.info(`hotel found ${hotel.id}`);
    return hotel;
}

export async function getAllHotels() {
    const hotels = await Hotel.findAll({
        where: {
            deletedAt: null
        }
    });

    if (!hotels) {
        logger.error("No hotels found");
        throw new NotFoundError("No hotels found");
    }

    logger.info(`hotels found ${hotels.length}`);
    return hotels
}

export async function softDeleteHotel(id: number) {
    const hotel = await Hotel.findByPk(id);

    if (!hotel) {
        logger.error(`hotel not found ${id}`);
        throw new NotFoundError(`hotel with id ${id} not found`);
    }

    hotel.deletedAt = new Date();
    await hotel.save(); // save changes to the database;

    return true;
}

// export async function updateHotel(id: number){
//     const hotel = await Hotel.update(id);

//     if(!hotel){
//         logger.error(`hotel not found ${id}`);
//         throw new NotFoundError(`hotel with ${id} not found`);
//     }

//     logger.info(`hotel updated ${hotel.id}`);
//     return hotel;
// }

