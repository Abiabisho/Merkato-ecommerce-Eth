import { db } from "../db.js";

export function login(req, res) {
  try {
    const { email, role } = req.body;
    let user;
    if (email) {
      user = db.getUserByEmail(email);
    } else if (role) {
      user = db.users.find(u => u.role === role);
    }

    if (!user) {
      user = db.users[0]; // fallback
    }

    // Set mock JWT session cookie
    res.cookie("merkato_session", user.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
    });

    res.json({
      success: true,
      message: `Signed in as ${user.name} (${user.role})`,
      user
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export function getCurrentUser(req, res) {
  try {
    const userId = req.cookies?.merkato_session || req.query.userId || "user-buyer-01";
    const user = db.getUserById(userId) || db.users[3]; // default buyer
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export function getAllUsers(req, res) {
  try {
    res.json({ success: true, users: db.users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export function logout(req, res) {
  res.clearCookie("merkato_session");
  res.json({ success: true, message: "Logged out" });
}
