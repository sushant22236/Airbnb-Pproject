import { StatusCodes } from "http-status-codes";
import { createHotelService, getAllHotelsService, getHotelByIdService, deleteHotelService } from "../services/hotel.service";
import { Response, NextFunction, Request } from "express";


export async function createHotelHandler(req: Request, res: Response, next: NextFunction) {
    const hotelResponse = await createHotelService(req.body);
    res.status(StatusCodes.CREATED).json({
        message: "Hotel created successfully",
        data: hotelResponse,
        success: true,
    })

}

export async function getHotelByIdHandler(req: Request, res: Response, next: NextFunction) {
    const hotelResponse = await getHotelByIdService(Number(req.params.id));
    res.status(StatusCodes.OK).json({
        message: "hotel found succesfully",
        data: hotelResponse,
        success: true,
    })
}

export async function getAllHotelHandler(req: Request, res: Response, next: NextFunction) {
    const hotelResponse = await getAllHotelsService();
    res.status(StatusCodes.OK).json({
        message: "All hotel found successfully",
        data: hotelResponse,
        success: true,
    })
}

export async function deleteHotelHandler(req: Request, res: Response, next: NextFunction) {
    const hotelResponse = await deleteHotelService(Number(req.params.id));
    res.status(StatusCodes.OK).json({
        message: "hotel deleted successfully",
        data: hotelResponse,
        success: true,
    })

}