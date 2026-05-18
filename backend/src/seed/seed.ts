import mongoose from 'mongoose';
import { connectDB } from '../config/db';
import { User } from '../models/User.model';
import { Lead } from '../models/Lead.model';
import { env } from '../config/env';
import { ROLES } from '../constants/roles';
import { LEAD_STATUS, LEAD_SOURCE } from '../constants/lead';

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Connect to database
    await connectDB();

    // 1. Clear existing collection records
    console.log('🧹 Purging existing Users and Leads collections...');
    await User.deleteMany({});
    await Lead.deleteMany({});

    // 2. Create Admin User
    console.log(`👤 Creating Admin: ${env.ADMIN_NAME} (${env.ADMIN_EMAIL})...`);
    const admin = await User.create({
      name: env.ADMIN_NAME,
      email: env.ADMIN_EMAIL,
      password: env.ADMIN_PASSWORD,
      role: ROLES.ADMIN,
    });

    // 3. Create Sales User
    const salesEmail = 'sales@gigflow.com';
    const salesPassword = 'Sales@123456';
    const salesName = 'Sarah Jenkins';
    console.log(`👤 Creating Sales User: ${salesName} (${salesEmail})...`);
    const sales = await User.create({
      name: salesName,
      email: salesEmail,
      password: salesPassword,
      role: ROLES.SALES,
    });

    // 4. Create sample leads array
    console.log('📋 Creating 30 diverse mock leads...');
    
    const mockLeadsData = [
      // Leads for Admin
      { name: 'Alex Rivera', email: 'alex.rivera@techflow.io', status: LEAD_STATUS.NEW, source: LEAD_SOURCE.WEBSITE, owner: admin._id },
      { name: 'Bethany Lopez', email: 'blopez@designco.com', status: LEAD_STATUS.CONTACTED, source: LEAD_SOURCE.INSTAGRAM, owner: admin._id },
      { name: 'Carlos Mendez', email: 'carlos.m@buildscale.org', status: LEAD_STATUS.QUALIFIED, source: LEAD_SOURCE.REFERRAL, owner: admin._id },
      { name: 'Diana Prince', email: 'diana@themyscira.gov', status: LEAD_STATUS.LOST, source: LEAD_SOURCE.WEBSITE, owner: admin._id },
      { name: 'Ethan Hunt', email: 'ehunt@imf.net', status: LEAD_STATUS.NEW, source: LEAD_SOURCE.REFERRAL, owner: admin._id },
      { name: 'Fiona Gallagher', email: 'fiona.g@southside.co', status: LEAD_STATUS.CONTACTED, source: LEAD_SOURCE.WEBSITE, owner: admin._id },
      { name: 'George Costanza', email: 'gcostanza@vandelay.com', status: LEAD_STATUS.QUALIFIED, source: LEAD_SOURCE.WEBSITE, owner: admin._id },
      { name: 'Harley Quinn', email: 'hquinn@arkham.org', status: LEAD_STATUS.LOST, source: LEAD_SOURCE.INSTAGRAM, owner: admin._id },
      { name: 'Ian Malcolm', email: 'imalcolm@jurassic.edu', status: LEAD_STATUS.NEW, source: LEAD_SOURCE.REFERRAL, owner: admin._id },
      { name: 'Julia Roberts', email: 'julia.r@hollywood.com', status: LEAD_STATUS.CONTACTED, source: LEAD_SOURCE.WEBSITE, owner: admin._id },
      { name: 'Kevin Parker', email: 'kparker@tameimpala.co', status: LEAD_STATUS.QUALIFIED, source: LEAD_SOURCE.INSTAGRAM, owner: admin._id },
      { name: 'Lois Lane', email: 'llane@dailyplanet.press', status: LEAD_STATUS.NEW, source: LEAD_SOURCE.WEBSITE, owner: admin._id },
      { name: 'Michael Scott', email: 'mscott@dundermifflin.com', status: LEAD_STATUS.CONTACTED, source: LEAD_SOURCE.REFERRAL, owner: admin._id },
      { name: 'Nancy Wheeler', email: 'nwheeler@hawkins.news', status: LEAD_STATUS.QUALIFIED, source: LEAD_SOURCE.WEBSITE, owner: admin._id },
      { name: 'Oscar Martinez', email: 'omartinez@dundermifflin.com', status: LEAD_STATUS.LOST, source: LEAD_SOURCE.REFERRAL, owner: admin._id },

      // Leads for Sarah (Sales)
      { name: 'Peter Parker', email: 'webshooter@dailybugle.com', status: LEAD_STATUS.NEW, source: LEAD_SOURCE.INSTAGRAM, owner: sales._id },
      { name: 'Quentin Beck', email: 'mysterio@illusions.io', status: LEAD_STATUS.CONTACTED, source: LEAD_SOURCE.WEBSITE, owner: sales._id },
      { name: 'Rachel Green', email: 'rachel@ralphlauren.com', status: LEAD_STATUS.QUALIFIED, source: LEAD_SOURCE.REFERRAL, owner: sales._id },
      { name: 'Steve Rogers', email: 'srogers@avengers.org', status: LEAD_STATUS.LOST, source: LEAD_SOURCE.WEBSITE, owner: sales._id },
      { name: 'Tony Stark', email: 'tony@starkindustries.com', status: LEAD_STATUS.QUALIFIED, source: LEAD_SOURCE.WEBSITE, owner: sales._id },
      { name: 'Ursula Buffay', email: 'ursula.b@twin.net', status: LEAD_STATUS.NEW, source: LEAD_SOURCE.REFERRAL, owner: sales._id },
      { name: 'Victor Stone', email: 'vstone@star-labs.com', status: LEAD_STATUS.CONTACTED, source: LEAD_SOURCE.WEBSITE, owner: sales._id },
      { name: 'Wanda Maximoff', email: 'wanda@westview.io', status: LEAD_STATUS.QUALIFIED, source: LEAD_SOURCE.INSTAGRAM, owner: sales._id },
      { name: 'Xavier Charles', email: 'professorx@xavier.edu', status: LEAD_STATUS.NEW, source: LEAD_SOURCE.REFERRAL, owner: sales._id },
      { name: 'Yosemite Sam', email: 'ysam@outlaw.com', status: LEAD_STATUS.LOST, source: LEAD_SOURCE.INSTAGRAM, owner: sales._id },
      { name: 'Zachary Levi', email: 'zlevi@shazam.org', status: LEAD_STATUS.CONTACTED, source: LEAD_SOURCE.WEBSITE, owner: sales._id },
      { name: 'Bruce Wayne', email: 'bruce@waynecorp.com', status: LEAD_STATUS.QUALIFIED, source: LEAD_SOURCE.REFERRAL, owner: sales._id },
      { name: 'Clark Kent', email: 'ckent@dailyplanet.press', status: LEAD_STATUS.NEW, source: LEAD_SOURCE.WEBSITE, owner: sales._id },
      { name: 'Arthur Curry', email: 'acurry@atlantis.gov', status: LEAD_STATUS.CONTACTED, source: LEAD_SOURCE.WEBSITE, owner: sales._id },
      { name: 'Barry Allen', email: 'ballen@ccpd.gov', status: LEAD_STATUS.QUALIFIED, source: LEAD_SOURCE.REFERRAL, owner: sales._id },
    ];

    await Lead.insertMany(mockLeadsData);
    console.log(`✅ Seeding complete! Database populated successfully.`);
    console.log('--------------------------------------------------');
    console.log(`🔑 ADMIN Login Details:`);
    console.log(`   Email:    ${env.ADMIN_EMAIL}`);
    console.log(`   Password: ${env.ADMIN_PASSWORD}`);
    console.log(`🔑 SALES User Login Details:`);
    console.log(`   Email:    ${salesEmail}`);
    console.log(`   Password: ${salesPassword}`);
    console.log('--------------------------------------------------');

    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    mongoose.connection.close();
    process.exit(1);
  }
};

seedDatabase();
