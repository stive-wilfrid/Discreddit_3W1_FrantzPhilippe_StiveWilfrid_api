import { ApiProperty } from '@nestjs/swagger';
import {IsNotEmpty, IsOptional, IsString, MinLength} from "class-validator";
import {i18nValidationMessage} from "nestjs-i18n";


export class CreateServeurDto {
  @ApiProperty({
    description: 'Le nom du serveur',
    example: 'informatique',
  })
  @IsString()
  @IsNotEmpty({ message: i18nValidationMessage('validation.NOT_EMPTY') })
  @MinLength(3)
    nom: string;

  @ApiProperty({
    description: 'La description du serveur',
    example: '',
  })
  @IsString()
  @IsNotEmpty({ message: i18nValidationMessage('validation.NOT_EMPTY') })
  description: string;

  @ApiProperty({
    description: "L'URL de l'image du serveur",
    example: 'https://www.bing.com/images/search?view=detailV2&ccid=VviB4M%2bA&id=BA9F2B51AD3A3CC22C9FFB83E7ECD06D835F015B&thid=OIP.VviB4M-AOvn5s5YGWnkNhAHaEO&mediaurl=https%3a%2f%2fwww.buzzwebzine.fr%2fwp-content%2fuploads%2f2022%2f09%2fNight-cafe-1.jpg&cdnurl=https%3a%2f%2fth.bing.com%2fth%2fid%2fR.56f881e0cf803af9f9b396065a790d84%3frik%3dWwFfg23Q7OeD%252bw%26pid%3dImgRaw%26r%3d0&exph=720&expw=1260&q=une+image&FORM=IRPRST&ck=062239B4BA6BE6D4651B828C2CD4A1AF&selectedIndex=6&itb=0',
  })
  @IsString()
  @IsOptional()
    image_url?: string;
}
