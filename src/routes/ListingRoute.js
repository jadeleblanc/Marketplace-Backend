const express = require("express");
const {
    getListings,
    getListingById,
    createListing,
    updateListing,
    deleteListing,
} = require("../controllers/ListingController");
const { protect } = require("../Middleware/AuthMiddleware");

const router = express.Router();

router.get("/", getListings);
router.get("/:id", getListingById);
router.post("/", protect, createListing);
router.put("/:id", protect, updateListing);
router.delete("/:id", protect, deleteListing);

module.exports = router;