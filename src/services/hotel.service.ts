import { createHotel, getHotelById } from "../repositories/hotel.repository";
import { createHotelDTo } from "../dtos/hotel.dto";

export async function createHotelService(hotelData: createHotelDTo) {
    const hotel = await createHotel(hotelData);
    return hotel;
}

export async function getHotelByIdService(id: number) {
    const hotel = await getHotelById(id);
    return hotel;
}