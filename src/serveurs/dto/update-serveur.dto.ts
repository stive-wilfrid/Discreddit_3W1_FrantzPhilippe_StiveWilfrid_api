import {PartialType} from "@nestjs/swagger";
import {CreateServeurDto} from "./create-serveurs.dto.js";


export class UpdateServeurDto extends PartialType(CreateServeurDto){
    nom?: string
    description?: string
    image_url?: string
}