exports.getRecords = async (req, res) => {
  try {
    const delay = Number(req.query.delayMs || 0);
    const safeDelay = Number.isFinite(delay) && delay >= 0 ? delay : 0;

    setTimeout(async () => {
      const { userId, role } = req.user;
      const records =
        role === 'Admin'
          ? [
              { id: 1, module: 'Users', action: 'Create User', accessLevel: 'Write', owner: userId },
              { id: 2, module: 'Users', action: 'Delete User', accessLevel: 'Write', owner: userId },
              { id: 3, module: 'Reports', action: 'View Admin Report', accessLevel: 'Read', owner: userId }
            ]
          : [
              { id: 1, module: 'Profile', action: 'View Profile', accessLevel: 'Read', owner: userId },
              { id: 2, module: 'Orders', action: 'View Orders', accessLevel: 'Read', owner: userId }
            ];

      res.json({
        user: {
          userId,
          role
        },
        records
      });
    }, safeDelay);
  } catch (error) {
    res.status(500).json(error);
  }
};
