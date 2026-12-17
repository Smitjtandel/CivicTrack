
const Complaint = require("../models/Complaint");
const cloudinary = require("../config/cloudinary");

// Create a new complaint
const createComplaint = async (req, res) => {
  try {
    const { title, category, description, location } = req.body;

    if (!title || !category || !description || !location) {
      return res.status(400).json({
        message: "Please fill in all required fields.",
      });
    }

    let imageUrl = "";

    // Upload image to Cloudinary if provided
    if (req.file) {
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: "civictrack/complaints",
            resource_type: "image",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );

        stream.end(req.file.buffer);
      });

      imageUrl = uploadResult.secure_url;
    }

    const complaintId = `CT-${Date.now()}`;

    const complaint = await Complaint.create({
      complaintId,
      title,
      category,
      description,
      location,
      image: imageUrl,
      reportedBy: req.user.id,
    });

    res.status(201).json({
      message: "Complaint submitted successfully!",
      complaint,
    });
  } catch (error) {
    console.error("Complaint creation error:", error);

    res.status(500).json({
      message: "Failed to submit complaint.",
      error: error.message,
    });
  }
};

// Get complaints submitted by the logged-in citizen
const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({
      reportedBy: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: complaints.length,
      complaints,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch complaints.",
      error: error.message,
    });
  }
};

// Get a specific complaint by its ID
const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      complaintId: req.params.complaintId,
      reportedBy: req.user.id,
    });

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found.",
      });
    }

    res.status(200).json({ complaint });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch complaint.",
      error: error.message,
    });
  }
};

// Get all complaints (admin only)
const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate("reportedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: complaints.length,
      complaints,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch complaints.",
      error: error.message,
    });
  }
};

// Update complaint status (admin only)
const updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["Pending", "In Progress", "Resolved"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid complaint status.",
      });
    }

    const complaint = await Complaint.findOneAndUpdate(
      { complaintId: req.params.complaintId },
      { status },
      { new: true, runValidators: true }
    );

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found.",
      });
    }

    res.status(200).json({
      message: "Complaint status updated successfully.",
      complaint,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update complaint status.",
      error: error.message,
    });
  }
};

module.exports = {
  createComplaint,
  getMyComplaints,
  getComplaintById,
  getAllComplaints,
  updateComplaintStatus,
};

