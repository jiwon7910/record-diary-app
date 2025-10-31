import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Edit2, Trash2 } from 'lucide-react';
import { PolaroidAlbum } from '../types';
import { getAlbum, updateAlbum } from '../utils/storage';

const AlbumDetailScreen = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [album, setAlbum] = useState<PolaroidAlbum | null>(null);

  useEffect(() => {
    if (id) {
      const loadedAlbum = getAlbum(id);
      setAlbum(loadedAlbum);
    }
  }, [id]);

  const handleDeletePhoto = (photoId: string) => {
    if (!album) return;
    const updatedPhotos = album.photos.filter(p => p.id !== photoId);
    updateAlbum(album.id, { photos: updatedPhotos });
    setAlbum({ ...album, photos: updatedPhotos });
  };

  if (!album) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="handwriting text-2xl text-gray-600">앨범을 찾을 수 없어요</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50">
      {/* 헤더 */}
      <div className="bg-white/80 backdrop-blur-sm sticky top-0 z-20 shadow-sm">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={() => navigate('/')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
          <div className="flex-1 text-center">
            <h2 className="handwriting text-2xl text-gray-800">
              {album.period || album.date || '소중한 추억'}
            </h2>
          </div>
          <button
            onClick={() => navigate(`/album/${album.id}/edit`)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Edit2 size={24} className="text-gray-700" />
          </button>
        </div>
      </div>

      {/* 앨범 정보 */}
      <div className="p-6 text-center">
        <div className="handwriting text-3xl text-gray-800 mb-2">{album.date}</div>
        {album.period && (
          <div className="handwriting text-xl text-gray-600 mb-4">{album.period}</div>
        )}
        {album.memo && (
          <div className="handwriting text-lg text-gray-700 bg-white/60 rounded-2xl p-4 inline-block max-w-md">
            {album.memo}
          </div>
        )}
      </div>

      {/* 사진 그리드 */}
      <div className="p-4 pb-24">
        {album.photos.length === 0 ? (
          <div className="text-center py-20">
            <div className="mb-6">
              <div className="inline-block p-8 bg-white rounded-full shadow-lg">
                <Plus size={48} className="text-gray-400" />
              </div>
            </div>
            <p className="handwriting text-2xl text-gray-600 mb-4">
              아직 사진이 없어요
            </p>
            <button
              className="btn btn-primary"
              onClick={() => navigate(`/album/${album.id}/edit`)}
            >
              + 사진 추가하기
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {album.photos
              .sort((a, b) => a.order - b.order)
              .map((photo) => (
                <div
                  key={photo.id}
                  className="relative group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                >
                  <img
                    src={photo.imageUri}
                    alt={photo.memo || '사진'}
                    className="w-full aspect-square object-cover"
                  />
                  {photo.memo && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                      <p className="handwriting text-white text-sm">{photo.memo}</p>
                    </div>
                  )}
                  <button
                    className="absolute top-2 right-2 p-2 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleDeletePhoto(photo.id)}
                  >
                    <Trash2 size={16} className="text-red-600" />
                  </button>
                </div>
              ))}
          </div>
        )}

        {/* 사진 추가 버튼 */}
        {album.photos.length > 0 && album.photos.length < 20 && (
          <div className="mt-6 text-center">
            <button
              className="btn btn-secondary"
              onClick={() => navigate(`/album/${album.id}/edit`)}
            >
              <Plus size={20} className="mr-2" />
              사진 더 추가하기 ({album.photos.length}/20)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlbumDetailScreen;
