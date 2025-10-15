import {
  Body,
  Controller,
  Post,
  Get,
  Param,
  Query,
  Delete,
} from '@nestjs/common';
import { ImageService } from './image.service';
import { UploadImageDto } from './dto/upload-image.dto';
import { AddCommentDto } from './dto/add-comment.dto';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/security/auth/auth.guard';
import { RoleGuard } from 'src/security/role/role.guard';
import { Roles } from 'src/security/decorators/roles.decorator';

@Controller('v1/image')
export class ImageController {
  constructor(private readonly imageService: ImageService) {}

  // Solo usuarios autenticados pueden subir imágenes
  @UseGuards(AuthGuard)
  @Post()
  uploadImage(@Body() uploadImageDto: UploadImageDto) {
    console.log(uploadImageDto);
    return this.imageService.uploadImage(uploadImageDto);
  }

  // Solo usuarios autenticados pueden agregar comentarios
  @UseGuards(AuthGuard)
  @Post('add/comment')
  addComment(@Body() addCommentDto: AddCommentDto) {
    return this.imageService.addComment(addCommentDto);
  }

  // No está implementado deleteImage, sólo es un ejemplo de cómo podemos usar RoleGuard
  // Solo administradores y moderadores pueden eliminar imágenes
  // @UseGuards(AuthGuard, RoleGuard)
  // @Roles('admin', 'moderator')
  // @Delete(':id')
  // deleteImage(@Param('id') imageId: string) {
  //   return this.imageService.deleteImage(imageId);
  // }

  // No está implementado deleteComment, sólo es un ejemplo de cómo podemos usar RoleGuard
  // Solo administradores pueden eliminar comentarios
  // @UseGuards(AuthGuard, RoleGuard)
  // @Roles('admin')
  // @Delete('comment/:id')
  // deleteComment(@Param('id') commentId: string) {
  //   return this.imageService.deleteComment(commentId);
  // }

  // Endpoint público - no necesita autenticación
  @Get('gallery/:id')
  getGalleryByUserId(
    @Param('id') userId: string,
    @Query('page') page: string,
    @Query('pageSize') pageSize: string,
  ) {
    return this.imageService.getGalleryByUserId(
      userId,
      +page || 1,
      +pageSize || 100,
    );
  }
}
