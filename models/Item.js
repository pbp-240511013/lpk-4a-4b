
const mongoose = require("mongoose");

// Membuat schema untuk data Item
const itemSchema = new mongoose.Schema(
  {
    nama: {
      type: String,
      required: [true, "Nama wajib diisi"]
    },

    harga: {
      type: Number,
      required: true,
      min: [0, "Harga tidak boleh negatif"]
    },

    kategori: {
      type: String,
      default: "umum"
    }
  },
  {
    timestamps: true
  }
);

// Membuat dan mengekspor model Item
module.exports = mongoose.model("Item", itemSchema);
