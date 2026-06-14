const Provider = require('../models/Provider');
const Transport = require('../models/Transport');

const providers = [
  { name: 'Mr. Parvej Shaikh', company: 'Shaikh Harvester', category: 'machinery', location: 'Wari', distance: '4.2 km', rating: 4.3, reviewCount: 47, tags: ['Crop Harvesting', 'Threshing', 'Tilling'], price: 1200, priceUnit: 'hour', avatar: 'PS', phone: '9876501234' },
  { name: 'Ramesh Patil', company: 'Patil Agri Equip', category: 'machinery', location: 'Rahata', distance: '7.1 km', rating: 4.8, reviewCount: 93, tags: ['Spraying', 'Seeding', 'Plowing'], price: 900, priceUnit: 'hour', avatar: 'RP', phone: '9876502345' },
  { name: 'Sanjay Mane', company: 'Mane Tractor Services', category: 'machinery', location: 'Kopargaon', distance: '1.5 km', rating: 4.5, reviewCount: 61, tags: ['Tractor Plowing', 'Field Leveling', 'Bund Making'], price: 800, priceUnit: 'hour', avatar: 'SM', phone: '9876503456' },
  { name: 'Suresh Kale', company: 'Kale Labor Group', category: 'manpower', location: 'Kopargaon', distance: '2.0 km', rating: 4.1, reviewCount: 38, tags: ['Planting', 'Weeding', 'Harvesting'], price: 350, priceUnit: 'worker/day', avatar: 'SK', phone: '9876504567' },
  { name: 'Ravi Jadhav', company: 'Jadhav Team (10 workers)', category: 'manpower', location: 'Shirdi', distance: '8.5 km', rating: 4.6, reviewCount: 72, tags: ['Sowing', 'Irrigation Assist', 'Pest Control'], price: 300, priceUnit: 'worker/day', avatar: 'RJ', phone: '9876505678' },
  { name: 'Meena Thakur', company: 'Women SHG Group', category: 'manpower', location: 'Sangamner', distance: '12 km', rating: 4.4, reviewCount: 55, tags: ['Vegetable Harvesting', 'Sorting', 'Packing'], price: 280, priceUnit: 'worker/day', avatar: 'MT', phone: '9876506789' },
  { name: 'Dilip Borate', company: 'Borate Drilling Services', category: 'well', location: 'Nevasa', distance: '15 km', rating: 4.7, reviewCount: 29, tags: ['Borewell Drilling', 'Water Testing', 'Pump Install'], price: 2500, priceUnit: 'day', avatar: 'DB', phone: '9876507890' },
  { name: 'Prakash Gaikwad', company: 'Gaikwad Well Works', category: 'well', location: 'Kopargaon', distance: '3.5 km', rating: 4.2, reviewCount: 41, tags: ['Open Well Cleaning', 'Pump Repair', 'Motor Install'], price: 1800, priceUnit: 'day', avatar: 'PG', phone: '9876508901' },
];

const transports = [
  { vehicleType: '🚛', vehicleName: 'Tata Ace', driver: 'Arun Desai', capacity: '2.5 ton', origin: 'Kopargaon Farm', destination: 'Pune APMC', distance: '148 km', duration: '3.5 hrs', price: 3200, tag: 'AI Optimal', tagType: 'teal', phone: '9876509012' },
  { vehicleType: '🚛', vehicleName: 'Mahindra Bolero', driver: 'Sunil Gade', capacity: '1 ton', origin: 'Rahata Depot', destination: 'Your Farm', distance: '18 km', duration: '45 min', price: 850, tag: 'New', tagType: 'amber', phone: '9876510123' },
  { vehicleType: '🚚', vehicleName: 'Mini Truck', driver: 'Vijay More', capacity: '3 ton', origin: 'Your Farm', destination: 'Shirdi Market', distance: '42 km', duration: '1.5 hrs', price: 1500, tag: 'Available', tagType: 'teal', phone: '9876511234' },
];

const seedDatabase = async () => {
  try {
    const pCount = await Provider.countDocuments();
    if (pCount === 0) {
      await Provider.insertMany(providers);
      console.log('✅ Providers seeded');
    }
    const tCount = await Transport.countDocuments();
    if (tCount === 0) {
      await Transport.insertMany(transports);
      console.log('✅ Transport seeded');
    }
  } catch (err) {
    console.error('Seed error:', err.message);
  }
};

module.exports = { seedDatabase };
