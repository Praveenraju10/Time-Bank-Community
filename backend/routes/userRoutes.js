const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const User = require("../models/User");
const TimeWallet = require("../models/TimeWallet");
const Transaction = require("../models/Transaction");
const ServiceListing = require("../models/ServiceListing");
const router = express.Router();

// Get user profile
router.get("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    const wallet = await TimeWallet.findOne({ user: req.user._id });
    
    res.json({ user, wallet });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update user profile
router.put("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      user.bio = req.body.bio !== undefined ? req.body.bio : user.bio;
      user.phone = req.body.phone !== undefined ? req.body.phone : user.phone;
      user.skills = req.body.skills !== undefined ? req.body.skills : user.skills;
      user.skills_wanted = req.body.skills_wanted !== undefined ? req.body.skills_wanted : user.skills_wanted;
      user.latitude = req.body.latitude !== undefined ? req.body.latitude : user.latitude;
      user.longitude = req.body.longitude !== undefined ? req.body.longitude : user.longitude;

      if (req.body.password) {
        user.password = req.body.password;
      }

      const updatedUser = await user.save();
      res.json({
        _id: updatedUser._id,
        username: updatedUser.username,
        email: updatedUser.email,
        bio: updatedUser.bio,
        phone: updatedUser.phone,
        skills: updatedUser.skills,
        skills_wanted: updatedUser.skills_wanted,
      });
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user wallet and transactions
router.get("/wallet", protect, async (req, res) => {
  try {
    const wallet = await TimeWallet.findOne({ user: req.user._id });
    const transactions = await Transaction.find({ user: req.user._id })
      .populate("related_listing", "title category")
      .sort("-createdAt");
      
    res.json({ wallet, transactions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user dashboard stats
router.get("/stats", protect, async (req, res) => {
  try {
    const provided_count = await ServiceListing.countDocuments({
      owner: req.user._id,
      completed: true
    });

    const received_count = await ServiceListing.countDocuments({
      accepted_by: req.user._id,
      completed: true
    });
    
    res.json({ provided_count, received_count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
