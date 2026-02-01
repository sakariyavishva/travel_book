require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const TravelPackage = require('./models/TravelPackage');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await TravelPackage.deleteMany({});

    // Create Admin
    const admin = new User({
      name: 'Admin User',
      email: 'admin@travel.com',
      password: 'adminpassword123',
      role: 'admin'
    });
    await admin.save();
    console.log('Admin user created: admin@travel.com / adminpassword123');

    // Create Sample Packages
    const packages = [
      {
        title: 'Paris Getaway',
        description: 'Experience the magic of the city of lights, from the charming cafes of Montmartre to the iconic landmarks like the Eiffel Tower.',
        price: 96000,
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
        highlights: ['Eiffel Tower visit', 'Louvre Museum tour', 'Evening Seine River Cruise']
      },
      {
        title: 'Bali Paradise',
        description: 'Escape to a tropical paradise with lush jungles, serene temples, and world-class beaches in beautiful Indonesia.',
        price: 64000,
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
        highlights: ['Ubud Art Market', 'Romantic Beach Dinner', 'Tegalalang Rice Terrace']
      },
      {
        title: 'Swiss Alps Adventure',
        description: 'Discover the breathtaking beauty of Switzerland with majestic mountains, crystal-clear lakes, and charming alpine villages.',
        price: 120000,
        image: 'https://images.unsplash.com/photo-1531310197839-ccf54634509e?w=800',
        highlights: ['Jungfraujoch Sphinx Observatory', 'Lake Brienz Cruise', 'Lucerne Old Town Walk']
      },
      {
        title: 'Tokyo Explorer',
        description: 'Immerse yourself in the vibrant culture of Japan, where ancient traditions blend seamlessly with futuristic technology.',
        price: 88000,
        image: 'https://images.unsplash.com/photo-1540959733332-e94e1b389e7a?w=800',
        highlights: ['Senso-ji Temple', 'Shibuya Crossing', 'Harajuku Street Food Tour']
      },
      {
        title: 'Kenya Safari Experience',
        description: 'Witness the incredible wildlife of the Maasai Mara and experience the raw beauty of the African savannah.',
        price: 200000,
        image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800',
        highlights: ['Maasai Mara National Reserve', 'Big Five Game Drive', 'Visit to a Maasai Village']
      },
      {
        title: 'Venice Romantic Escape',
        description: 'Explore the winding canals and historic architecture of the most romantic city in Italy.',
        price: 104000,
        image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800',
        highlights: ['Grand Canal Gondola Ride', 'St. Marks Basilica', 'Murano Glass Workshop']
      },
      {
        title: 'Kyoto Cultural Tour',
        description: 'Step back in time in the heart of traditional Japan, filled with temples, gardens, and geisha districts.',
        price: 76000,
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800',
        highlights: ['Fushimi Inari Shrine', 'Kinkaku-ji (Golden Pavilion)', 'Arashiyama Bamboo Grove']
      },
      {
        title: 'New York City Highlights',
        description: 'Experience the energy of the Big Apple, from Broadway shows to the serene Central Park.',
        price: 144000,
        image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
        highlights: ['Statue of Liberty', 'Times Square', 'Empire State Building']
      },
      {
        title: 'Santorini Sunset',
        description: 'Relax on the iconic blue-domed cliffs overlooking the sparkling Aegean Sea in Greece.',
        price: 112000,
        image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800',
        highlights: ['Oia Sunset View', 'Volcanic Beach Visit', 'Wine Tasting Tour']
      },
      {
        title: 'Cairo Ancient Wonders',
        description: 'Discover the secrets of the Pharaohs and the majesty of the Great Pyramids of Giza.',
        price: 56000,
        image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=800',
        highlights: ['Giza Pyramids & Sphinx', 'Egyptian Museum', 'Khan el-Khalili Bazaar']
      },
      {
        title: 'Iceland Northern Lights',
        description: 'Chase the Aurora Borealis amidst stunning glaciers, waterfalls, and volcanic landscapes.',
        price: 176000,
        image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?w=800',
        highlights: ['Blue Lagoon Spa', 'Golden Circle Tour', 'Northern Lights Safari']
      },
      {
        title: 'Sydney Opera House & Harbor',
        description: 'Explore the vibrant harbor city of Sydney, featuring world-famous landmarks and beautiful beaches.',
        price: 128000,
        image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800',
        highlights: ['Sydney Opera House Tour', 'Bondi Beach Coastal Walk', 'Harbor Bridge Climb']
      },
      {
        title: 'Rio de Janeiro Carnival',
        description: 'Dance to the rhythm of samba and enjoy the breathtaking views from Christ the Redeemer.',
        price: 100000,
        image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800',
        highlights: ['Christ the Redeemer', 'Sugarloaf Mountain', 'Copacabana Beach']
      },
      {
        title: 'Amsterdam Canal Cruise',
        description: 'Cycle through historic streets and cruise along the picturesque canals of Amsterdam.',
        price: 72000,
        image: 'https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?w=800',
        highlights: ['Anne Frank House', 'Van Gogh Museum', 'Canal District Bike Tour']
      },
      {
        title: 'Dubai Luxury Desert Safari',
        description: 'Experience the glitz and glamour of Dubai, combined with a thrilling desert adventure.',
        price: 160000,
        image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800',
        highlights: ['Burj Khalifa Observation Deck', 'Dune Bashing', 'Dubai Mall Shopping']
      }
    ];

    await TravelPackage.insertMany(packages);
    console.log('Sample packages seeded!');

    process.exit();
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedData();
