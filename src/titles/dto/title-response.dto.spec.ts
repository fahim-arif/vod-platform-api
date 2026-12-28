import type { Title } from '../titles.service';
import { TitleResponseDto } from './title-response.dto';

const title: Title = {
  id: 42n,
  publicId: '0190a5b2-7c3e-7d4f-8a1b-2c3d4e5f6a7b',
  kind: 'MOVIE',
  status: 'PUBLISHED',
  name: 'Arrival',
  createdAt: new Date('2026-01-01T00:00:00Z'),
  updatedAt: new Date('2026-01-02T00:00:00Z'),
};

describe('TitleResponseDto', () => {
  it('exposes the public UUID as id', () => {
    expect(TitleResponseDto.from(title)).toEqual({
      id: title.publicId,
      name: 'Arrival',
    });
  });

  it('never leaks the internal id or other model fields (ADR 0001)', () => {
    const json = JSON.parse(
      JSON.stringify(TitleResponseDto.from(title)),
    ) as Record<string, unknown>;

    expect(Object.keys(json).sort()).toEqual(['id', 'name']);
    expect(Object.values(json)).not.toContain('42');
  });
});
