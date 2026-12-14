import { createHotelService, getHotelByIdService } from "../services/hotel.service";
import { Response, NextFunction, Request } from "express";


export async function createHotelHandler(req: Request, res: Response, next: NextFunction) {
    const hotelResponse = await createHotelService(req.body);
    res.status(201).json({
        message: "Hotel created successfully",
        data: hotelResponse,
        success: true,
    })

}

export async function getHotelByIdHandler(req: Request, res: Response, next: NextFunction) {
    const hotelResponse = await getHotelByIdService(Number(req.params.id));
    res.status(200).json({
        message: "hotel found succesfully",
        data: hotelResponse,
        success: true,
    })
}