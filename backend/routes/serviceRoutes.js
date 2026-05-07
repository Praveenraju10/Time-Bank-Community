const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const ServiceListing = require("../models/ServiceListing");
const TimeWallet = require("../models/TimeWallet");
const Transaction = require("../models/Transaction");
const Notification = require("../models/Notification");
const mongoose = require("mongoose");
const router = express.Router();

// Get all active open services
router.get("/", protect, async (req, res) => {
  try {
    const services = await ServiceListing.find({ is_active: true, status: { $in: ['open', 'requested', 'accepted'] } })
      .populate("owner", "username email skills")
      .populate("requested_by", "username email skills")
      .populate("accepted_by", "username email skills")
      .sort("-createdAt");
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new barter listing
router.post("/", protect, async (req, res) => {
  const { title, description, offering_skill, requesting_skill, duration_minutes } = req.body;

  try {
    const service = await ServiceListing.create({
      owner: req.user._id,
      title,
      description,
      offering_skill,
      requesting_skill,
      duration_minutes: duration_minutes || 60,
      status: 'open'
    });
    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Request a barter
router.post("/:id/request", protect, async (req, res) => {
  try {
    const service = await ServiceListing.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: "Listing not found" });
    }

    if (service.owner.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: "Cannot request your own listing" });
    }

    if (service.status !== 'open') {
      return res.status(400).json({ message: "Listing is no longer open" });
    }

    service.requested_by = req.user._id;
    service.status = 'requested';
    await service.save();

    await Notification.create({
      user: service.owner,
      title: "Barter Requested",
      body: `${req.user.username} has requested to barter with you!`,
    });

    res.json({ status: "requested", service });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Approve a barter request
router.post("/:id/approve", protect, async (req, res) => {
  try {
    const service = await ServiceListing.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: "Listing not found" });
    }

    if (service.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Only the owner can approve" });
    }

    if (service.status !== 'requested' || !service.requested_by) {
      return res.status(400).json({ message: "No pending request to approve" });
    }

    service.accepted_by = service.requested_by;
    service.status = 'accepted';
    await service.save();

    await Notification.create({
      user: service.accepted_by,
      title: "Barter Approved",
      body: `${req.user.username} approved your barter request!`,
    });

    res.json({ status: "accepted", service });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Complete a barter
router.post("/:id/complete", protect, async (req, res) => {
  try {
    const service = await ServiceListing.findById(req.params.id);

    if (!service) {
      throw new Error("Listing not found");
    }

    // Since it's an equal barter, either owner or accepted user can theoretically click complete.
    // For simplicity, we'll let only the owner complete it (they verify the barter happened).
    if (service.owner.toString() !== req.user._id.toString()) {
      throw new Error("Only the listing owner can mark it complete");
    }

    if (service.status !== 'accepted' || !service.accepted_by) {
      throw new Error("Barter is not yet approved");
    }

    const ownerWallet = await TimeWallet.findOne({ user: service.owner });
    const providerWallet = await TimeWallet.findOne({ user: service.accepted_by });

    // In a direct barter, both taught and both learned. So both earn time, but both spend time.
    // However, the user said: "keep acoring to the time of each course the wallet need to gets add."
    // If they exchange 60 mins of java for 60 mins of python, we can just give +60 to both or net 0.
    // Let's assume standard behavior: both get + duration_minutes for teaching, and - duration_minutes for learning.
    // We will just log EARN and SERVE transactions for BOTH so they get equal credit history.

    // Owner taught offering_skill, so owner EARNS
    // Owner learned requesting_skill, so owner SERVES (spends)
    
    // Both wallets essentially remain unchanged in balance_minutes, but we record the activity.
    // Let's actually just award the time as a bonus or net it out. 
    // To make it fun, we just don't deduct, we just add the time they taught as a reward for bartering!
    ownerWallet.balance_minutes += service.duration_minutes;
    await ownerWallet.save();
    
    await Transaction.create({
      user: service.owner,
      amount_minutes: service.duration_minutes,
      transaction_type: "EARN",
      related_listing: service._id,
      description: `Taught ${service.offering_skill} (Barter)`,
    });

    providerWallet.balance_minutes += service.duration_minutes;
    await providerWallet.save();
    
    await Transaction.create({
      user: service.accepted_by,
      amount_minutes: service.duration_minutes,
      transaction_type: "EARN",
      related_listing: service._id,
      description: `Taught ${service.requesting_skill} (Barter)`,
    });

    service.status = 'completed';
    service.completed = true;
    service.is_active = false;
    await service.save();

    await Notification.create({
      user: service.accepted_by,
      title: "Barter Completed",
      body: `Barter complete! You earned ${service.duration_minutes} minutes.`,
    });

    res.json({ status: "completed" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
