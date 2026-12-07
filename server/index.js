import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import authRoutes from './routes/auth.js';
import projectRoutes from './routes/project.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);

app.set("json spaces", 2);

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to FundStarter API 🚀",

    platform: {
      name: "FundStarter",
      title: "The Crowdfunding Platform",
      description:
        "A full-stack crowdfunding platform that connects project creators with contributors to support innovative ideas and fundraising campaigns.",
      version: "1.0.0",
      status: "Operational",
    },
    overview: {
      purpose:
        "Provide a digital platform where creators can launch fundraising projects and contributors can discover and support them.",

      userRoles: [
        {
          role: "creator",
          description:
            "Users who create, manage and publish fundraising projects."
        },
        {
          role: "user",
          description:
            "Users who explore projects, contribute funds and track project progress."
        }
      ]
    },
    features: [
      "User Registration and Authentication",
      "JWT-Based Authorization",
      "Role-Based Access Control",
      "Create and Manage Fundraising Projects",
      "Browse and Discover Projects",
      "Project Contribution Management",
      "Funding Progress Tracking",
      "Project Updates and Announcements"
    ],
    developer: {
      project: "FundStarter",
      repository:"https://github.com/Lab-Dev-Pranav/FundStarter_Crowdfunding_Platform",
      Developer: "Pranav Patil",
      portfolio: "https://devpranav.in",
      contact: "mailto:pranavpatilg2004@gmail.com",
    },
    timestamp: new Date().toISOString()
  });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    console.log('Connected to MongoDB');
  })
  .catch((err) => console.error(err));
