import Customer from '../models/Customer.js';
import ErrorHandler from '../utils/errorHandler.js';

// Create customer
export const createCustomer = async (req, res, next) => {
  try {
    const { name, phone, email, address, aadharNumber, panNumber, notes, tags } = req.body;

    if (!name || !phone) {
      return next(new ErrorHandler('Name and phone are required', 400));
    }

    const customer = await Customer.create({
      userId: req.userId,
      name,
      phone,
      email,
      address,
      aadharNumber,
      panNumber,
      notes,
      tags,
    });

    res.status(201).json({
      success: true,
      message: 'Customer created successfully',
      customer,
    });
  } catch (error) {
    next(error);
  }
};

// Get all customers
export const getCustomers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, tag } = req.query;

    const query = { userId: req.userId };

    if (search) {
      query.$text = { $search: search };
    }

    if (tag) {
      query.tags = tag;
    }

    const customers = await Customer.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Customer.countDocuments(query);

    res.status(200).json({
      success: true,
      customers,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get customer by ID
export const getCustomer = async (req, res, next) => {
  try {
    const { id } = req.params;

    const customer = await Customer.findOne({
      _id: id,
      userId: req.userId,
    });

    if (!customer) {
      return next(new ErrorHandler('Customer not found', 404));
    }

    res.status(200).json({
      success: true,
      customer,
    });
  } catch (error) {
    next(error);
  }
};

// Update customer
export const updateCustomer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, phone, email, address, notes, tags, riskScore } = req.body;

    let customer = await Customer.findOne({
      _id: id,
      userId: req.userId,
    });

    if (!customer) {
      return next(new ErrorHandler('Customer not found', 404));
    }

    customer.name = name || customer.name;
    customer.phone = phone || customer.phone;
    customer.email = email || customer.email;
    customer.address = address || customer.address;
    customer.notes = notes || customer.notes;
    customer.tags = tags || customer.tags;
    customer.riskScore = riskScore || customer.riskScore;
    customer.updatedAt = new Date();

    await customer.save();

    res.status(200).json({
      success: true,
      message: 'Customer updated successfully',
      customer,
    });
  } catch (error) {
    next(error);
  }
};

// Delete customer
export const deleteCustomer = async (req, res, next) => {
  try {
    const { id } = req.params;

    const customer = await Customer.findOneAndDelete({
      _id: id,
      userId: req.userId,
    });

    if (!customer) {
      return next(new ErrorHandler('Customer not found', 404));
    }

    res.status(200).json({
      success: true,
      message: 'Customer deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createCustomer,
  getCustomers,
  getCustomer,
  updateCustomer,
  deleteCustomer,
};
