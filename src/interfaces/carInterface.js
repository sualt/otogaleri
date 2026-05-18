// Araç veri modeli — Interface tanımı
export const defaultCar = {
  id: null,
  brand: '',
  model: '',
  year: '',
  price: '',
  km: '',
  fuel: 'Benzin',
  transmission: 'Manuel',
  color: '',
  status: 'Satışta',
  image: '',
  description: '',
};

export const fuelTypes = ['Benzin', 'Dizel', 'Elektrik', 'Hibrit', 'LPG'];
export const transmissionTypes = ['Manuel', 'Otomatik', 'Yarı Otomatik'];
export const statusTypes = ['Satışta', 'Rezerve', 'Satıldı'];

export const carBrands = [
  'Audi', 'BMW', 'Mercedes', 'Volkswagen', 'Toyota',
  'Honda', 'Ford', 'Renault', 'Peugeot', 'Fiat',
  'Volvo', 'Porsche', 'Ferrari', 'Lamborghini', 'Tesla'
];

// Örnek başlangıç verileri
export const sampleCars = [
  {
    id: 1,
    brand: 'BMW',
    model: 'M3 Competition',
    year: '2023',
    price: '3.250.000',
    km: '12.500',
    fuel: 'Benzin',
    transmission: 'Otomatik',
    color: 'Siyah',
    status: 'Satışta',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80',
    description: 'Sıfır kilometre sayılır, hasar kayıtsız, tam servis bakımlı.',
  },
  {
    id: 2,
    brand: 'Audi',
    model: 'RS6 Avant',
    year: '2022',
    price: '4.100.000',
    km: '28.000',
    fuel: 'Benzin',
    transmission: 'Otomatik',
    color: 'Gri',
    status: 'Satışta',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80',
    description: 'Sport paket, panoramik tavan, 360° kamera sistemi mevcut.',
  },
  {
    id: 3,
    brand: 'Mercedes',
    model: 'AMG GT 63',
    year: '2021',
    price: '5.500.000',
    km: '45.000',
    fuel: 'Benzin',
    transmission: 'Otomatik',
    color: 'Beyaz',
    status: 'Rezerve',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80',
    description: 'Night paket, Burmester ses sistemi, aktif arka aks diferansiyeli.',
  },
];