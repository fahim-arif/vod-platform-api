import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { TitlesService } from './titles.service';
import { CreateTitleDto } from './dto/create-title.dto';
import { UpdateTitleDto } from './dto/update-title.dto';
import { TitleResponseDto } from './dto/title-response.dto';

// `:id` is always the public UUIDv7 (ADR 0001)
const PublicId = () => new ParseUUIDPipe({ version: '7' });

@Controller('titles')
export class TitlesController {
  constructor(private readonly titlesService: TitlesService) {}

  @Post()
  async create(@Body() dto: CreateTitleDto): Promise<TitleResponseDto> {
    return TitleResponseDto.from(await this.titlesService.create(dto));
  }

  @Get()
  async findAll(): Promise<TitleResponseDto[]> {
    const titles = await this.titlesService.findAll();
    return titles.map((title) => TitleResponseDto.from(title));
  }

  @Get(':id')
  async findOne(
    @Param('id', PublicId()) id: string,
  ): Promise<TitleResponseDto> {
    return TitleResponseDto.from(await this.titlesService.findOne(id));
  }

  @Patch(':id')
  async update(
    @Param('id', PublicId()) id: string,
    @Body() dto: UpdateTitleDto,
  ): Promise<TitleResponseDto> {
    return TitleResponseDto.from(await this.titlesService.update(id, dto));
  }

  // No DELETE route: content is unpublished, never hard-deleted (ADR 0005)
  @Post(':id/unpublish')
  @HttpCode(HttpStatus.OK)
  async unpublish(
    @Param('id', PublicId()) id: string,
  ): Promise<TitleResponseDto> {
    return TitleResponseDto.from(await this.titlesService.unpublish(id));
  }
}
