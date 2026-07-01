import httpStatus from "http-status";
import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import crypto from "crypto";
import Meeting from "../models/meeting.model.js";

export async function Register(req, res) {
  try {
    const { name, username, password } = req.body;

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(httpStatus.FOUND).json({
        success: true,
        message: "User already exists"
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name: name,
      username: username,
      password: hashedPassword
    })

    return res.status(httpStatus.CREATED).json({
      success: true,
      message: "User Registered successfully"
    })
  } catch (error) {
    res.json({
      success: false,
      message: "Something went Wrong",
      error: error.message
    })
  }
}


export async function login(req, res) {
  try {

    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(httpStatus[400]).json({
        success: false,
        message: "username and password required"
      })
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(httpStatus.NOT_FOUND).json({
        success: false,
        message: "User not found"
      })
    }

    const isCorrect = await bcrypt.compare(password, user.password);
    if (!isCorrect) {
      return res.status(httpStatus.UNAUTHORIZED).json({
        success: false,
        message: "Password is incorrect"
      })
    }

    let token = crypto.randomBytes(20).toString("hex");

    user.token = token;
    await user.save();
    return res.status(httpStatus.OK).json({
      success: true,
      message: "Login successful",
      token: token
    })

  } catch (error) {
    res.json({
      success: false,
      message: error.message
    })
  }
}

export async function getUserHistory(req, res) {
  const { token } = req.query;

  try {
    const user = await User.findOne({ token: token });
    const meetings = await Meeting.find({ user_id: user.username })
    res.json(meetings)
  } catch (error) {
    res.json({
      message: `Something went wrong ${error}`
    })
  }
}

export async function addToHistory(req, res) {
  const {token, meeting_code} = req.body;

  try {
    const user = await User.findOne({token: token});

    const newMeeting = await Meeting.create({
      user_id: user.username,
      meetingCode: meeting_code
    })

    await newMeeting.save();
    res.status(httpStatus.CREATED).json({
      message: "added code to history"
    })
  } catch (error) {
    res.json({
      message: `Something went wrong ${error}`
    })
  }
}