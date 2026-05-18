import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CarModal from './components/CarModal';
import CarDetail from './components/CarDetail';
import Home from './pages/Home';
import CarList from './pages/CarList';
import About from './pages/About';
import { sampleCars } from './interfaces/carInterface';

export default function App() {
  const [cars, setCars] = useState(() => {
    const saved = localStorage.getItem('autogallery_cars');
    return saved ? JSON.parse(saved) : sampleCars;
  });

  const [isModalOpen,  setIsModalOpen]  = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [editCar,      setEditCar]      = useState(null);
  const [detailCar,    setDetailCar]    = useState(null);

  useEffect(() => {
    localStorage.setItem('autogallery_cars', JSON.stringify(cars));
  }, [cars]);

  const handleAdd = useCallback(() => {
    setEditCar(null);
    setIsModalOpen(true);
  }, []);

  const handleEdit = useCallback((car) => {
    setEditCar(car);
    setIsDetailOpen(false);
    setIsModalOpen(true);
  }, []);

  const handleDelete = useCallback((id) => {
    if (window.confirm('Bu aracı silmek istediğinize emin misiniz?')) {
      setCars(prev => prev.filter(c => c.id !== id));
      setIsDetailOpen(false);
    }
  }, []);

  const handleSave = useCallback((formData) => {
    setCars(prev => {
      const exists = prev.find(c => c.id === formData.id);
      if (exists) return prev.map(c => c.id === formData.id ? formData : c);
      return [{ ...formData, id: Date.now() }, ...prev];
    });
  }, []);

  const handleDetail = useCallback((car) => {
    setDetailCar(car);
    setIsDetailOpen(true);
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-carbon-950">
        <Navbar onAddNew={handleAdd} />
        <div className="pt-[60px]">
          <Routes>
            <Route path="/"      element={<Home onAddNew={handleAdd} cars={cars} />} />
            <Route path="/cars"  element={
              <CarList
                cars={cars}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onAddNew={handleAdd}
                onDetail={handleDetail}
              />
            } />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>

        <CarModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
          editCar={editCar}
        />

        <CarDetail
          isOpen={isDetailOpen}
          car={detailCar}
          onClose={() => setIsDetailOpen(false)}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </BrowserRouter>
  );
}