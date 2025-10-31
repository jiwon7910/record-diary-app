export interface PolaroidAlbum {
  id: string;
  coverPhoto?: string; // 폴라로이드 커버 사진
  date: string; // 날짜 (필기체)
  period?: string; // 기간 (필기체, 예: "2024년 봄")
  memo: string; // 메모 (필기체)
  createdAt: Date;
  updatedAt: Date;
  photos: Photo[]; // 소앨범 안의 사진들 (최대 20장)
}

export interface Photo {
  id: string;
  albumId: string;
  imageUri: string;
  memo?: string; // 사진별 메모
  createdAt: Date;
  order: number; // 정렬 순서
}
