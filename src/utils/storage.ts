import { PolaroidAlbum } from '../types';

const STORAGE_KEY = 'record-diary-albums';

export const loadAlbums = (): PolaroidAlbum[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.map((album: any) => ({
        ...album,
        createdAt: new Date(album.createdAt),
        updatedAt: new Date(album.updatedAt),
        photos: album.photos.map((photo: any) => ({
          ...photo,
          createdAt: new Date(photo.createdAt),
        })),
      }));
    }
  } catch (error) {
    console.error('Failed to load albums:', error);
  }
  return [];
};

export const saveAlbums = (albums: PolaroidAlbum[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(albums));
  } catch (error) {
    console.error('Failed to save albums:', error);
  }
};

export const addAlbum = (album: PolaroidAlbum): void => {
  const albums = loadAlbums();
  albums.push(album);
  saveAlbums(albums);
};

export const updateAlbum = (albumId: string, updates: Partial<PolaroidAlbum>): void => {
  const albums = loadAlbums();
  const index = albums.findIndex(a => a.id === albumId);
  if (index !== -1) {
    albums[index] = { ...albums[index], ...updates, updatedAt: new Date() };
    saveAlbums(albums);
  }
};

export const deleteAlbum = (albumId: string): void => {
  const albums = loadAlbums();
  const filtered = albums.filter(a => a.id !== albumId);
  saveAlbums(filtered);
};

export const getAlbum = (albumId: string): PolaroidAlbum | null => {
  const albums = loadAlbums();
  return albums.find(a => a.id === albumId) || null;
};
