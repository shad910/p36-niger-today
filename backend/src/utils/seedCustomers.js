const mongoose = require("mongoose");
require("dotenv").config();
const { Customer, Subscription, User } = require("../models");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Connected to MongoDB for customer seeding");
  } catch (err) {
    console.error("Error connecting to MongoDB:", err);
    process.exit(1);
  }
};

const seedCustomers = async () => {
  try {
    // Find an admin user to optionally associate with
    const admin = await User.findOne({ role: { $in: ["admin", "superAdmin"] } });
    const adminId = admin ? admin._id : undefined;

    const today = new Date();

    // Helper to calculate relative date
    const getFutureDate = (days) => {
      const d = new Date(today);
      d.setDate(d.getDate() + days);
      d.setHours(23, 59, 59, 999);
      return d;
    };

    const getPastDate = (days) => {
      const d = new Date(today);
      d.setDate(d.getDate() - days);
      d.setHours(0, 0, 0, 0);
      return d;
    };

    const dummyCustomers = [
      // 1. Expiring soon in 10 days
      {
        fullName: "Tariqul Islam",
        phone: "+8801711223344",
        email: "tariqul.islam@example.com",
        startDate: getPastDate(80),
        durationMonths: 3,
        expiresAt: getFutureDate(10),
      },
      // 2. Expiring soon in 7 days
      {
        fullName: "Nusrat Jahan",
        phone: "+8801812334455",
        email: "nusrat.jahan@example.com",
        startDate: getPastDate(83),
        durationMonths: 3,
        expiresAt: getFutureDate(7),
      },
      // 3. Expiring soon in 3 days
      {
        fullName: "Rafiqul Hasan",
        phone: "+8801913445566",
        email: "rafiqul.hasan@example.com",
        startDate: getPastDate(87),
        durationMonths: 3,
        expiresAt: getFutureDate(3),
      },
      // 4. Expiring tomorrow / 1 day
      {
        fullName: "Sadia Sultana",
        phone: "+8801614556677",
        email: "sadia.sultana@example.com",
        startDate: getPastDate(89),
        durationMonths: 3,
        expiresAt: getFutureDate(1),
      },
      // 5. Expired 2 days ago (in grace period)
      {
        fullName: "Kamrul Ahmed",
        phone: "+8801715667788",
        email: "kamrul.ahmed@example.com",
        startDate: getPastDate(92),
        durationMonths: 3,
        expiresAt: getPastDate(2),
      },
      // 6. Expired 15 days ago
      {
        fullName: "Mahmudur Rahman",
        phone: "+8801816778899",
        email: "mahmud.rahman@example.com",
        startDate: getPastDate(105),
        durationMonths: 3,
        expiresAt: getPastDate(15),
      },
      // 7. Active - 6 Months plan (Expires in 45 days)
      {
        fullName: "Farhana Akter",
        phone: "+8801917889900",
        email: "farhana.akter@example.com",
        startDate: getPastDate(135),
        durationMonths: 6,
        expiresAt: getFutureDate(45),
      },
      // 8. Active - 12 Months plan (Expires in 180 days)
      {
        fullName: "Arif Hossain",
        phone: "+8801618990011",
        email: "arif.hossain@example.com",
        startDate: getPastDate(185),
        durationMonths: 12,
        expiresAt: getFutureDate(180),
      },
      // 9. Active - 3 Months plan (Expires in 25 days)
      {
        fullName: "Shamima Nasrin",
        phone: "+8801719001122",
        email: "shamima.nasrin@example.com",
        startDate: getPastDate(65),
        durationMonths: 3,
        expiresAt: getFutureDate(25),
      },
      // 10. Active - Fresh customer (Expires in 90 days)
      {
        fullName: "Tanvir Chowdhury",
        phone: "+8801810112233",
        email: "tanvir.chowdhury@example.com",
        startDate: today,
        durationMonths: 3,
        expiresAt: getFutureDate(90),
      },
    ];

    console.log(`Starting to seed ${dummyCustomers.length} dummy customers...`);

    for (const data of dummyCustomers) {
      // Check if already exists by phone to avoid duplicates
      const existing = await Customer.findOne({ phone: data.phone });
      if (existing) {
        console.log(`Customer ${data.fullName} (${data.phone}) already exists. Skipping.`);
        continue;
      }

      const initialRenewal = {
        periodStart: data.startDate,
        periodEnd: data.expiresAt,
        durationMonths: data.durationMonths,
        type: "initial",
        startedFrom: "payment",
        paymentDate: data.startDate,
        createdAt: data.startDate,
      };

      const customer = await Customer.create({
        ...data,
        userId: adminId,
        renewals: [initialRenewal],
      });

      // Insert corresponding Subscription record in separate collection
      await Subscription.create({
        customerId: customer._id,
        userId: adminId,
        periodStart: data.startDate,
        periodEnd: data.expiresAt,
        durationMonths: data.durationMonths,
        type: "initial",
        startedFrom: "payment",
        paymentDate: data.startDate,
        status: data.expiresAt < today ? "expired" : (data.expiresAt <= getFutureDate(10) ? "expiring" : "active"),
      });

      console.log(`Created customer: ${customer.fullName} [Expires: ${data.expiresAt.toISOString().split("T")[0]}]`);
    }

    console.log("Customer dummy data seeded successfully!");
  } catch (err) {
    console.error("Error seeding customers:", err);
  } finally {
    mongoose.disconnect();
  }
};

connectDB().then(() => seedCustomers());
