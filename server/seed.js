import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Profile from "./models/Profile.js";
import Interest from "./models/Interest.js";

dotenv.config();

const seed = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/shree_match";
    await mongoose.connect(mongoUri);

    console.log("Connected to MongoDB, clearing existing data...");

    await Promise.all([User.deleteMany({}), Profile.deleteMany({}), Interest.deleteMany({})]);

    const salt = await bcrypt.genSalt(10);

    const adminPassword = await bcrypt.hash("Admin1234", salt);
    const userPassword = await bcrypt.hash("User1234", salt);

    const [adminUser, normalUser] = await User.create([
      {
        name: "Admin User",
        email: "admin@example.com",
        password: adminPassword,
        role: "admin"
      },
      {
        name: "Normal User",
        email: "user@example.com",
        password: userPassword,
        role: "user"
      }
    ]);

    const usersForProfiles = await User.insertMany([
      { name: "Priya Sharma", email: "priya@example.com", password: userPassword },
      { name: "Rahul Verma", email: "rahul@example.com", password: userPassword },
      { name: "Anita Singh", email: "anita@example.com", password: userPassword },
      { name: "Arjun Mehta", email: "arjun@example.com", password: userPassword },
      { name: "Sneha Iyer", email: "sneha@example.com", password: userPassword },
      { name: "Vikram Reddy", email: "vikram@example.com", password: userPassword },
      { name: "Pooja Patel", email: "pooja@example.com", password: userPassword },
      { name: "Karan Malhotra", email: "karan@example.com", password: userPassword },
      { name: "Neha Kapoor", email: "neha@example.com", password: userPassword },
      { name: "Aditya Roy", email: "aditya@example.com", password: userPassword }
    ]);

    const profilesPayload = [
      {
        user: usersForProfiles[0]._id,
        gender: "female",
        dob: new Date("1998-01-15"),
        age: 28,
        height: 163,
        religion: "Hindu",
        motherTongue: "Hindi",
        caste: "Brahmin",
        education: "B.Tech",
        occupation: "IT Engineer",
        income: "12 LPA",
        city: "Delhi",
        state: "Delhi",
        country: "India",
        about: "Software engineer based in Delhi, values family and career balance.",
        interests: ["Travel", "Music", "Reading"],
        photos: [],
        profileStatus: "approved"
      },
      {
        user: usersForProfiles[1]._id,
        gender: "male",
        dob: new Date("1996-05-20"),
        age: 30,
        height: 175,
        religion: "Hindu",
        motherTongue: "Hindi",
        caste: "Vaishya",
        education: "MBA",
        occupation: "Marketing Manager",
        income: "18 LPA",
        city: "Jaipur",
        state: "Rajasthan",
        country: "India",
        about: "Marketing professional who loves exploring new cuisines.",
        interests: ["Food", "Travel"],
        photos: [],
        profileStatus: "approved"
      },
      {
        user: usersForProfiles[2]._id,
        gender: "female",
        dob: new Date("2000-03-10"),
        age: 26,
        height: 160,
        religion: "Hindu",
        motherTongue: "Hindi",
        caste: "Kshatriya",
        education: "CA",
        occupation: "Chartered Accountant",
        income: "15 LPA",
        city: "Mumbai",
        state: "Maharashtra",
        country: "India",
        about: "Finance professional with a love for numbers and travel.",
        interests: ["Finance", "Travel"],
        photos: [],
        profileStatus: "approved"
      },
      {
        user: usersForProfiles[3]._id,
        gender: "male",
        dob: new Date("1995-11-01"),
        age: 31,
        height: 178,
        religion: "Hindu",
        motherTongue: "Gujarati",
        caste: "Bania",
        education: "M.Tech",
        occupation: "Software Architect",
        income: "30 LPA",
        city: "Bangalore",
        state: "Karnataka",
        country: "India",
        about: "Tech leader who enjoys mentoring and problem-solving.",
        interests: ["Technology", "Reading"],
        photos: [],
        profileStatus: "approved"
      },
      {
        user: usersForProfiles[4]._id,
        gender: "female",
        dob: new Date("1999-07-22"),
        age: 27,
        height: 162,
        religion: "Hindu",
        motherTongue: "Tamil",
        caste: "Iyer",
        education: "MBBS",
        occupation: "Doctor",
        income: "20 LPA",
        city: "Chennai",
        state: "Tamil Nadu",
        country: "India",
        about: "Doctor with a caring nature and strong family values.",
        interests: ["Medicine", "Classical Music"],
        photos: [],
        profileStatus: "approved"
      },
      {
        user: usersForProfiles[5]._id,
        gender: "male",
        dob: new Date("1997-02-14"),
        age: 29,
        height: 176,
        religion: "Hindu",
        motherTongue: "Telugu",
        caste: "Reddy",
        education: "BBA",
        occupation: "Entrepreneur",
        income: "25 LPA",
        city: "Hyderabad",
        state: "Telangana",
        country: "India",
        about: "Entrepreneur running his own startup, ambitious and grounded.",
        interests: ["Startups", "Fitness"],
        photos: [],
        profileStatus: "approved"
      },
      {
        user: usersForProfiles[6]._id,
        gender: "female",
        dob: new Date("2001-09-05"),
        age: 25,
        height: 158,
        religion: "Hindu",
        motherTongue: "Gujarati",
        caste: "Patel",
        education: "B.Des",
        occupation: "Designer",
        income: "10 LPA",
        city: "Ahmedabad",
        state: "Gujarat",
        country: "India",
        about: "Creative designer who loves art and fashion.",
        interests: ["Design", "Art"],
        photos: [],
        profileStatus: "approved"
      },
      {
        user: usersForProfiles[7]._id,
        gender: "male",
        dob: new Date("1994-04-18"),
        age: 32,
        height: 180,
        religion: "Hindu",
        motherTongue: "Punjabi",
        caste: "Khatri",
        education: "B.Com",
        occupation: "Businessman",
        income: "40 LPA",
        city: "Chandigarh",
        state: "Chandigarh",
        country: "India",
        about: "Business owner with a modern outlook and traditional roots.",
        interests: ["Business", "Travel"],
        photos: [],
        profileStatus: "approved"
      },
      {
        user: usersForProfiles[8]._id,
        gender: "female",
        dob: new Date("1998-08-30"),
        age: 28,
        height: 164,
        religion: "Hindu",
        motherTongue: "Hindi",
        caste: "Khatri",
        education: "MBA",
        occupation: "HR Manager",
        income: "14 LPA",
        city: "Pune",
        state: "Maharashtra",
        country: "India",
        about: "HR professional, people person with love for community work.",
        interests: ["People", "Music"],
        photos: [],
        profileStatus: "approved"
      },
      {
        user: usersForProfiles[9]._id,
        gender: "male",
        dob: new Date("1996-12-12"),
        age: 30,
        height: 172,
        religion: "Hindu",
        motherTongue: "Bengali",
        caste: "Kayastha",
        education: "MBA",
        occupation: "Banker",
        income: "16 LPA",
        city: "Kolkata",
        state: "West Bengal",
        country: "India",
        about: "Banking professional, calm and composed personality.",
        interests: ["Finance", "Cricket"],
        photos: [],
        profileStatus: "approved"
      }
    ];

    await Profile.insertMany(profilesPayload);

    console.log("Seed data inserted successfully.");
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
};

seed();

