import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { PolaroidAlbum } from '../types';
import { loadAlbums, deleteAlbum } from '../utils/storage';

const MainScreen = () => {
  const [albums, setAlbums] = useState<PolaroidAlbum[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    setAlbums(loadAlbums());
  }, []);

  const handleDelete = (e: React.MouseEvent, albumId: string) => {
    e.stopPropagation();
    if (confirm('이 추억을 삭제하시겠어요?')) {
      deleteAlbum(albumId);
      setAlbums(loadAlbums());
    }
  };

  const getRandomRotation = () => {
    return (Math.random() - 0.5) * 8; // -4도 ~ +4도
  };

  return (
    <div className="min-h-screen p-4 pb-24">
      {/* 헤더 */}
      <div className="text-center mb-8 fade-in">
        <h1 className="handwriting text-5xl text-gray-800 mb-2" style={{ fontSize: '3rem' }}>
          기록일지
        </h1>
        <p className="handwriting text-xl text-gray-600">
          나의 소중한 추억들
        </p>
      </div>

      {/* 폴라로이드 그리드 */}
      {albums.length === 0 ? (
        <div className="text-center py-20 fade-in">
          <div className="mb-6">
            <div className="inline-block p-8 bg-white rounded-full shadow-lg">
              <Plus size={48} className="text-gray-400" />
            </div>
          </div>
          <p className="handwriting text-2xl text-gray-600 mb-4">
            아직 추억이 없어요
          </p>
          <p className="handwriting text-lg text-gray-500 mb-8">
            첫 번째 폴라로이드를 만들어볼까요?
          </p>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/album/new')}
          >
            + 첫 추억 만들기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4 fade-in">
          {albums.map((album) => (
            <div
              key={album.id}
              className="polaroid cursor-pointer relative group"
              style={{ '--rotation': `${getRandomRotation()}deg` } as React.CSSProperties}
              onClick={() => navigate(`/album/${album.id}`)}
            >
              {/* 편집/삭제 버튼 */}
              <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                <button
                  className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/album/${album.id}/edit`);
                  }}
                >
                  <Edit2 size={16} className="text-gray-700" />
                </button>
                <button
                  className="p-2 bg-white rounded-full shadow-md hover:bg-red-50"
                  onClick={(e) => handleDelete(e, album.id)}
                >
                  <Trash2 size={16} className="text-red-600" />
                </button>
              </div>

              {/* 폴라로이드 이미지 */}
              <div className="polaroid-image overflow-hidden rounded-sm">
                {album.coverPhoto ? (
                  <img
                    src={album.coverPhoto}
                    alt={album.memo || '추억'}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
                    <Plus size={32} className="text-white opacity-50" />
                  </div>
                )}
              </div>

              {/* 폴라로이드 텍스트 */}
              <div className="polaroid-text">
                {album.date && (
                  <div className="text-gray-700 mb-1">{album.date}</div>
                )}
                {album.period && (
                  <div className="text-gray-600 text-sm mb-1">{album.period}</div>
                )}
                {album.memo && (
                  <div className="text-gray-800">{album.memo}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 플로팅 추가 버튼 */}
      {albums.length > 0 && (
        <button
          className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 transition-transform z-30"
          onClick={() => navigate('/album/new')}
        >
          <Plus size={28} />
        </button>
      )}
    </div>
  );
};

export default MainScreen;
