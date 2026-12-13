const express = require("express");
const Room = require("../models/Room");

const router = express.Router();

// GET - All rooms
router.get("/", async (req, res) => {
  try {
    const rooms = await Room.find().sort({ number: 1 });

    res.json({
      success: true,
      count: rooms.length,
      data: rooms,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Rooms load nahi ho paaye",
      error: error.message,
    });
  }
});

// GET - Single room
router.get("/:id", async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room nahi mila",
      });
    }

    res.json({
      success: true,
      data: room,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// POST - Add room
router.post("/", async (req, res) => {
  try {
    const room = await Room.create(req.body);

    res.status(201).json({
      success: true,
      message: "Room successfully add ho gaya",
      data: room,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Room add nahi ho paaya",
      error: error.message,
    });
  }
});

// PUT - Update room
router.put("/:id", async (req, res) => {
  try {
    const room = await Room.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room nahi mila",
      });
    }

    res.json({
      success: true,
      message: "Room successfully update ho gaya",
      data: room,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Room update nahi ho paaya",
      error: error.message,
    });
  }
});

// DELETE - Delete room
router.delete("/:id", async (req, res) => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room nahi mila",
      });
    }

    res.json({
      success: true,
      message: "Room successfully delete ho gaya",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Room delete nahi ho paaya",
      error: error.message,
    });
  }
});

module.exports = router;