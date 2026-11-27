/* eslint-disable @typescript-eslint/no-unused-vars -- stub methods until Prisma is wired up */
import { Injectable, NotImplementedException } from '@nestjs/common';
import { CreateTitleDto } from './dto/create-title.dto';
import { UpdateTitleDto } from './dto/update-title.dto';

/**
 * Placeholder for the Prisma Title model until the schema exists.
 * `id` is internal (ADR 0001) and must never reach a response;
 * controllers map through TitleResponseDto.
 */
export interface Title {
  id: bigint;
  publicId: string;
  name: string;
}

@Injectable()
export class TitlesService {
  create(_dto: CreateTitleDto): Promise<Title> {
    throw new NotImplementedException();
  }

  findAll(): Promise<Title[]> {
    throw new NotImplementedException();
  }

  findOne(_publicId: string): Promise<Title> {
    throw new NotImplementedException();
  }

  update(_publicId: string, _dto: UpdateTitleDto): Promise<Title> {
    throw new NotImplementedException();
  }

  /** Hides the title without deleting it (ADR 0005). Titles are never hard-deleted. */
  unpublish(_publicId: string): Promise<Title> {
    throw new NotImplementedException();
  }
}
