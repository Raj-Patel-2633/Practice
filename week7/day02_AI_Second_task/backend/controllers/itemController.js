const mongoose = require("mongoose");
const Item = require("../models/Item");

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

async function getItems(_req, res) {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    return res.status(200).json(items);
  } catch (err) {
    return res.status(500).json({ message: err?.message || "Server error" });
  }
}

async function getItemById(req, res) {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(404).json({ message: "Item not found" });
    }

    const item = await Item.findById(id);
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    return res.status(200).json(item);
  } catch (err) {
    return res.status(500).json({ message: err?.message || "Server error" });
  }
}

async function createItem(req, res) {
  try {
    const { name } = req.body || {};

    if (!name || typeof name !== "string" || name.trim() === "") {
      return res.status(400).json({ message: "Name is required." });
    }

    const item = await Item.create({ name: name.trim() });
    return res.status(201).json(item);
  } catch (err) {
    return res.status(500).json({ message: err?.message || "Server error" });
  }
}

async function updateItem(req, res) {
  try {
    const { id } = req.params;
    const { name } = req.body || {};

    if (!isValidObjectId(id)) {
      return res.status(404).json({ message: "Item not found" });
    }

    if (!name || typeof name !== "string" || name.trim() === "") {
      return res.status(400).json({ message: "Name is required." });
    }

    const item = await Item.findByIdAndUpdate(
      id,
      { name: name.trim() },
      { new: true, runValidators: true }
    );

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    return res.status(200).json(item);
  } catch (err) {
    return res.status(500).json({ message: err?.message || "Server error" });
  }
}

async function deleteItem(req, res) {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(404).json({ message: "Item not found" });
    }

    const item = await Item.findByIdAndDelete(id);
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    return res.status(200).json({ message: "Item deleted successfully." });
  } catch (err) {
    return res.status(500).json({ message: err?.message || "Server error" });
  }
}

module.exports = {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
};

