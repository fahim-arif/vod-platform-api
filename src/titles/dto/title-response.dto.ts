import type { Title } from '../titles.service';

/**
 * The only shape a title takes in an API response (ADR 0001).
 *
 * Fields are copied one by one, never spread, so the internal integer id
 * (and anything else added to the model later) cannot leak by accident.
 * `id` here is the public UUIDv7, not the database primary key.
 */
export class TitleResponseDto {
  readonly id: string;
  readonly name: string;

  private constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
  }

  static from(title: Title): TitleResponseDto {
    return new TitleResponseDto(title.publicId, title.name);
  }
}
