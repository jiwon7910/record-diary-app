import { Routes, Route } from 'react-router-dom';
import MainScreen from './components/MainScreen';
import AlbumDetailScreen from './components/AlbumDetailScreen';
import AlbumEditScreen from './components/AlbumEditScreen';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainScreen />} />
      <Route path="/album/:id" element={<AlbumDetailScreen />} />
      <Route path="/album/:id/edit" element={<AlbumEditScreen />} />
      <Route path="/album/new" element={<AlbumEditScreen />} />
    </Routes>
  );
}

export default App;
