const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Organization = require('../models/Organization');

// Login controller
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password',
      });
    }

    // Find user and include password field
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Compare passwords
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        role: user.role,
        organizationId: user.organizationId,
      },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        organizationId: user.organizationId,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// Register organization (Super Admin only)
exports.registerOrganization = async (req, res) => {
  try {
    const { organizationName, address, superAdminName, superAdminEmail, superAdminPassword } = req.body;

    // Validate input
    if (!organizationName || !address || !superAdminName || !superAdminEmail || !superAdminPassword) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // Check if email already exists
    const existingUser = await User.findOne({ email: superAdminEmail });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists',
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(superAdminPassword, 10);

    // Create organization first
    const organization = new Organization({
      organizationName,
      address,
    });

    const savedOrganization = await organization.save();

    // Create Super Admin user
    const user = new User({
      name: superAdminName,
      email: superAdminEmail,
      password: hashedPassword,
      role: 'Super Admin',
      organizationId: savedOrganization._id,
    });

    const savedUser = await user.save();

    // Update organization with createdBy
    savedOrganization.createdBy = savedUser._id;
    await savedOrganization.save();

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: savedUser._id,
        email: savedUser.email,
        role: savedUser.role,
        organizationId: savedOrganization._id,
      },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      success: true,
      message: 'Organization and Super Admin created successfully',
      token,
      organization: {
        id: savedOrganization._id,
        organizationName: savedOrganization.organizationName,
        address: savedOrganization.address,
      },
      user: {
        id: savedUser._id,
        name: savedUser.name,
        email: savedUser.email,
        role: savedUser.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// Logout controller
exports.logout = (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Logout successful',
  });
};
