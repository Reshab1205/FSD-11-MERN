const express = require("express");
const user = require("../models/userModel");

const register = async (req, res) => {
  try {
    const inputData = req.body;
    if (Object.keys(inputData).length === 0) {
      return res.status(404).json({ message: "Provide Details to Register" });
    }
    const checkExistingData = await user.findOne({
      $or: [
        { email: inputData.email },
        { mobile_number: inputData.mobile_number },
        { aadhar_number: inputData.aadhar_number },
      ],
    });

    if (checkExistingData) {
      return res.status(404).json({ message: "Account Already Exists" });
    }
    const data = await user.create(inputData);

    return res
      .status(200)
      .json({ message: "Account Created Successfully", data: data });
  } catch (err) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const login = async (req, res) => {
  try {
    const inputData = req.body;
    if (Object.keys(inputData).length === 0) {
      return res.status(404).json({ message: "Provide Details to Register" });
    }
    const checkEmail = await user.findOne({ email: inputData.email });

    if (!checkEmail) {
      return res.status(404).json({ message: "Account Does not Exists" });
    }
    if (checkEmail.password !== inputData.password) {
      return res.status(500).json({ message: "Invalid Credentials" });
    }
    return res.status(200).json({ message: "Login Successfull", data:checkEmail });
  } catch (err) {
    return res.status(500).json({ message: "Internal Server Error", err: err });
  }
};

const fetchUser = async (req, res) => {
  try {
   const data =  await user.find()
   if(!data) {
       return res.status(404).json({message: 'Users not found'})
   }
   return res.status(200).json({message: 'Users', data:data})
  } catch (err) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const updateUser = async (req, res) => {
  try {
    const id = req.params.id
    const inputData = req.body
     if (Object.keys(inputData).length === 0) {
      return res.status(404).json({ message: "Provide Details to Register" });
    }
    const data = await user.findByIdAndUpdate(id, inputData, {
        new:true
    })
    return res.status(200).json({message:"User Updated", data:data})
  } catch (err) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const deleteUser = async (req, res) => {
    try {
    const id = req.params.id
    await user.findByIdAndDelete(id)
    return res.status(200).json({message:"User Deleted"})
  } catch (err) {
    return res.status(500).json({ message: "Internal Server Error" });
  }

}
module.exports = { register, login, fetchUser, updateUser, deleteUser };
