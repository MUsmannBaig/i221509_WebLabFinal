const User = require('../models/User');

exports.getMembers = async (req, res) => {
  try {
    const members = await User.find({ role: 'member' }).select('-password');
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateMemberStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!['active', 'suspended'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status. Must be active or suspended.' });
    }

    const member = await User.findById(req.params.id);

    if (!member) {
      return res.status(404).json({ message: 'Member not found' });
    }

    if (member.role !== 'member') {
      return res.status(400).json({ message: 'Can only update status of members' });
    }

    member.status = status;
    await member.save();

    res.json({
      _id: member._id,
      name: member.name,
      email: member.email,
      status: member.status
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
