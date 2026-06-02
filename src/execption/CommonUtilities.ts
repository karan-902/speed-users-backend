import { Response } from "express";

export type TMetaData = {
    httpCode: number;
    data: unknown;
};
export default class CommonUtilities {
    static sendResponse(response: Response, metadata: TMetaData) {
        return response.status(metadata.httpCode).json(metadata.data);
    }
}
