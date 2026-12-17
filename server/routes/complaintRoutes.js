const express = require("express");
const router = express.Router();

const {
  createComplaint,
  getMyComplaints,
  getComplaintById,
  getAllComplaints,
  updateComplaintStatus,
} = require("../controllers/complaintController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Citizen routes
router.post("/", protect, upload.single("image"), createComplaint);
router.get("/my", protect, getMyComplaints);

// Admin routes
router.get("/admin/all", protect, adminOnly, getAllComplaints);

router.patch(
  "/admin/:complaintId/status",
  protect,
  adminOnly,
  updateComplaintStatus
);

// Generic citizen route
router.get("/:complaintId", protect, getComplaintById);

module.exports = router;


