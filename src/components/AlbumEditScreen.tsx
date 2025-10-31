import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, Image as ImageIcon, X } from 'lucide-react';
import { PolaroidAlbum, Photo } from '../types';
import { getAlbum, addAlbum, updateAlbum } from '../utils/storage';

const AlbumEditScreen = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isNew = id === 'new';
  
  const [album, setAlbum] = useState<Partial<PolaroidAlbum>>({
    date: '',
    period: '',
    memo: '',
    photos: [],
  });

  useEffect(() => {
    if (!isNew && id) {
      const loadedAlbum = getAlbum(id);
      if (loadedAlbum) {
        setAlbum(loadedAlbum);
      }
    }
  }, [id, isNew]);

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const newPhotos: Photo[] = [];
    const currentPhotoCount = album.photos?.length || 0;

    Array.from(files).slice(0, 20 - currentPhotoCount).forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUri = e.target?.result as string;
        const photo: Photo = {
          id: `photo_${Date.now()}_${index}`,
          albumId: album.id || 'temp',
          imageUri,
          createdAt: new Date(),
          order: currentPhotoCount + index,
        };
        newPhotos.push(photo);

        if (newPhotos.length === Math.min(files.length, 20 - currentPhotoCount)) {
          setAlbum(prev => ({
            ...prev,
            photos: [...(prev.photos || []), ...newPhotos],
            coverPhoto: prev.coverPhoto || imageUri, // 첫 사진을 커버로
          }));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDeletePhoto = (photoId: string) => {
    const updatedPhotos = album.photos?.filter(p => p.id !== photoId) || [];
    setAlbum({
      ...album,
      photos: updatedPhotos,
      coverPhoto: updatedPhotos.length > 0 ? updatedPhotos[0].imageUri : undefined,
    });
  };

  const handleSave = () => {
    if (!album.date && !album.memo) {
      alert('날짜나 메모를 입력해주세요');
      return;
    }

    const now = new Date();
    const albumData: PolaroidAlbum = {
      id: isNew ? `album_${Date.now()}` : id!,
      date: album.date || new Date().toLocaleDateString('ko-KR'),
      period: album.period,
      memo: album.memo || '',
      coverPhoto: album.coverPhoto || album.photos?.[0]?.imageUri,
      photos: album.photos || [],
      createdAt: isNew ? now : (album as PolaroidAlbum).createdAt,
      updatedAt: now,
    };

    if (isNew) {
      addAlbum(albumData);
    } else {
      updateAlbum(albumData.id, albumData);
    }

    navigate(isNew ? '/' : `/album/${albumData.id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50">
      {/* 헤더 */}
      <div className="bg-white/80 backdrop-blur-sm sticky top-0 z-20 shadow-sm">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
          <div className="flex-1 text-center">
            <h2 className="handwriting text-2xl text-gray-800">
              {isNew ? '새 추억 만들기' : '추억 수정하기'}
            </h2>
          </div>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full handwriting text-lg hover:shadow-lg transition-shadow"
          >
            저장
          </button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* 폴라로이드 미리보기 */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="handwriting text-xl text-gray-700 mb-4">폴라로이드 미리보기</h3>
          <div className="polaroid max-w-xs mx-auto">
            <div className="polaroid-image overflow-hidden rounded-sm">
              {album.coverPhoto ? (
                <img
                  src={album.coverPhoto}
                  alt="커버"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
                  <ImageIcon size={32} className="text-white opacity-50" />
                </div>
              )}
            </div>
            <div className="polaroid-text">
              {album.date && <div className="text-gray-700 mb-1">{album.date}</div>}
              {album.period && <div className="text-gray-600 text-sm mb-1">{album.period}</div>}
              {album.memo && <div className="text-gray-800">{album.memo}</div>}
            </div>
          </div>
        </div>

        {/* 사진 추가 */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="handwriting text-xl text-gray-700 mb-4">
            사진 추가 ({(album.photos?.length || 0)}/20)
          </h3>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageSelect}
            className="hidden"
            id="photo-input"
            disabled={(album.photos?.length || 0) >= 20}
          />
          <label
            htmlFor="photo-input"
            className={`btn ${(album.photos?.length || 0) >= 20 ? 'btn-secondary' : 'btn-primary'} w-full mb-4 cursor-pointer`}
          >
            <Camera size={20} className="mr-2" />
            {(album.photos?.length || 0) >= 20 ? '사진은 최대 20장까지 추가할 수 있어요' : '사진 선택하기'}
          </label>

          {/* 선택된 사진들 */}
          {album.photos && album.photos.length > 0 && (
            <div className="grid grid-cols-3 gap-3">
              {album.photos.map((photo, index) => (
                <div key={photo.id} className="relative group">
                  <img
                    src={photo.imageUri}
                    alt={`사진 ${index + 1}`}
                    className="w-full aspect-square object-cover rounded-lg"
                  />
                  <button
                    className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleDeletePhoto(photo.id)}
                  >
                    <X size={14} />
                  </button>
                  {index === 0 && (
                    <div className="absolute bottom-1 left-1 px-2 py-1 bg-purple-500 text-white text-xs rounded">
                      커버
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 필기체 입력 필드들 */}
        <div className="bg-white rounded-2xl p-6 shadow-lg space-y-4">
          <h3 className="handwriting text-xl text-gray-700 mb-4">추억 기록하기</h3>
          
          <div>
            <label className="block handwriting text-lg text-gray-700 mb-2">
              날짜
            </label>
            <input
              type="text"
              className="input handwriting"
              placeholder="2024년 10월 28일"
              value={album.date || ''}
              onChange={(e) => setAlbum({ ...album, date: e.target.value })}
            />
          </div>

          <div>
            <label className="block handwriting text-lg text-gray-700 mb-2">
              기간 (선택)
            </label>
            <input
              type="text"
              className="input handwriting"
              placeholder="2024년 가을"
              value={album.period || ''}
              onChange={(e) => setAlbum({ ...album, period: e.target.value })}
            />
          </div>

          <div>
            <label className="block handwriting text-lg text-gray-700 mb-2">
              메모
            </label>
            <textarea
              className="textarea handwriting"
              placeholder="오늘의 소중한 추억을 기록해보세요..."
              value={album.memo || ''}
              onChange={(e) => setAlbum({ ...album, memo: e.target.value })}
              rows={4}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlbumEditScreen;
