import {PartialType} from "@nestjs/mapped-types";
import {CreateServeurDto} from "./create-serveurs.dto.js";


export class UpdateServeurDto extends PartialType(CreateServeurDto){
    nom?: string
    description?: string
    image_url?: string
}