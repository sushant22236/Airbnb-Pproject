import { createHotel, getAllHotels, getHotelById, softDeleteHotel } from "../repositories/hotel.repository";
import { createHotelDTo } from "../dtos/hotel.dto";

export async function createHotelService(hotelData: createHotelDTo) {
    const hotel = await createHotel(hotelData);
    return hotel;
}

export async function getHotelByIdService(id: number) {
    const hotel = await getHotelById(id);
    return hotel;
}

export async function getAllHotelsService() {
    const hotel = await getAllHotels()
    return hotel;
}

export async function deleteHotelService(id: number) {
    const hotel = await softDeleteHotel(id)
    return hotel;
}