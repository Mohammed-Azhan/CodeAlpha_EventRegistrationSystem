const Registration = require('../models/Registration');
const User = require('../models/User');

exports.registerUser = async (req, res) => {
  const { name, email, eventId } = req.body;

  let user = await User.findOne({ email });
  if (!user) user = await User.create({ name, email });

  const existing = await Registration.findOne({ user: user._id, event: eventId });
  if (existing) return res.status(400).json({ msg: "Already registered" });

  const registration = await Registration.create({ user: user._id, event: eventId });
  res.status(201).json(registration);
};

exports.cancelRegistration = async (req, res) => {
  const { registrationId } = req.params;
  await Registration.findByIdAndDelete(registrationId);
  res.json({ msg: "Cancelled successfully" });
};
