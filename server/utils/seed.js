import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Issue from '../models/Issue.js';

dotenv.config();

const sampleIssues = [
  {
    title: 'Main Breaker Tripping in Block B Server Room',
    description:
      'The 32A circuit breaker feeding the rack cooling unit in Block B trips every 2 hours under peak load. Immediate inspection of wiring and load balancing required.',
    category: 'Electrical',
    priority: 'High',
    status: 'In Progress',
  },
  {
    title: 'Water Pipe Leak Under 3rd Floor Restroom Sink',
    description:
      'Continuous water dripping from the P-trap joint under the middle washbasin in the 3rd floor east restroom. Water is pooling on the tile floor.',
    category: 'Plumbing',
    priority: 'High',
    status: 'Pending',
  },
  {
    title: 'Wi-Fi Access Point Offline in Conference Room 204',
    description:
      'Ubiquiti ceiling access point in Conference Room 204 shows no LED indicator and is unreachable from the network controller. PoE switch port reset did not resolve.',
    category: 'Internet',
    priority: 'High',
    status: 'Pending',
  },
  {
    title: 'Ergonomic Office Chair Hydraulic Cylinder Broken',
    description:
      'Workstation #14 desk chair pneumatic cylinder no longer holds height and sinks immediately when seated. Needs cylinder replacement or chair swap.',
    category: 'Furniture',
    priority: 'Low',
    status: 'Pending',
  },
  {
    title: 'Deep Sanitization Needed in Ground Floor Cafeteria',
    description:
      'Following the weekend catering event, the grease trap area and beverage station require deep degreasing and sanitization before Monday morning service.',
    category: 'Cleaning',
    priority: 'Medium',
    status: 'Resolved',
  },
  {
    title: 'Flickering LED Panel Lights in North Corridor',
    description:
      'Three recessed 60x60 LED ceiling panels near the elevator lobby are strobing continuously, causing eye strain for staff walking through the corridor.',
    category: 'Electrical',
    priority: 'Medium',
    status: 'In Progress',
  },
  {
    title: 'Low Hot Water Pressure in Hostel Wing C Showers',
    description:
      'Residents on the 4th floor of Wing C report very weak hot water flow between 6:30 AM and 8:30 AM. Booster pump pressure gauge reads below normal.',
    category: 'Plumbing',
    priority: 'Medium',
    status: 'In Progress',
  },
  {
    title: 'High Packet Loss on 2nd Floor Ethernet Wall Ports',
    description:
      'Wall jacks 2B-11 through 2B-16 experience 18% packet loss and intermittent link drops. Patch panel termination in IDF closet needs testing.',
    category: 'Internet',
    priority: 'Medium',
    status: 'Resolved',
  },
  {
    title: 'Loose Hinges on Main Study Hall Double Doors',
    description:
      'Top hinge screws on the right-hand timber door of the main study hall have stripped out, causing the door to drag against the frame when closing.',
    category: 'Furniture',
    priority: 'Medium',
    status: 'Pending',
  },
  {
    title: 'Overflowing Recycling Bins in Parking Level B1',
    description:
      'Cardboard and plastic recycling bins near the B1 service elevator have not been cleared for three days and are obstructing the pedestrian walkway.',
    category: 'Cleaning',
    priority: 'Low',
    status: 'Resolved',
  },
  {
    title: 'Access Card Reader Beeping Continuously at Side Gate',
    description:
      'RFID reader at the West Pedestrian Gate emits a constant high-pitched fault tone after yesterday evening rainstorm. Badge scans still work intermittently.',
    category: 'Other',
    priority: 'High',
    status: 'Pending',
  },
  {
    title: 'Window Blind Cord Snapped in Meeting Pod 3',
    description:
      'The roller blind chain in Meeting Pod 3 snapped, leaving the blind stuck halfway down. Needs replacement bead chain mechanism.',
    category: 'Other',
    priority: 'Low',
    status: 'Resolved',
  },
];

const runSeed = async () => {
  try {
    await connectDB();

    if (process.argv[2] === '-d') {
      await Issue.deleteMany();
      console.log('All existing issues deleted from database.');
      process.exit(0);
    }

    await Issue.deleteMany();
    const created = await Issue.insertMany(sampleIssues);
    console.log(`Successfully seeded ${created.length} maintenance issues into MongoDB.`);
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Database seeding failed:', error.message);
    process.exit(1);
  }
};

runSeed();