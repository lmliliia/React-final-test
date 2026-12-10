import type { Genre } from '../models';

export const mapGenreIds = (ids: number[], genresMap: Record<number, string>): Genre[] =>
    ids.filter((id) => genresMap[id]).map((id) => ({ id, name: genresMap[id] }));