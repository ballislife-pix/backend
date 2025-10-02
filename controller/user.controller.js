const usermodel = require("../model/user.model")

const UserSignup = async (req, res) => {

    console.log(req.body);

    try {
        const { username, email, password } = req.body
        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are mandatory", status: false })
        }
        const newUser = await usermodel.create({ username, email, password })
        if (newUser) {
            return res.status(200).json({ message: "User Signup Succesful", status: true })
        }
    } catch (error) {
        if (error.message.includes("E11000 duplicate key error collection")) {
            return res.status(500).json({ message: "User already exists", ststus: false })
        }
    }
}

const UserLogin = async (req, res) => {
    console.log(req.body);

    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are mandatory", status: false })
        }

        const CheckUser = await usermodel.findOne({ email, password })
        if (CheckUser.email === email && CheckUser.password === password) {
            return res.status(200).json({ message: "User Signup Succesful", status: true })
        } else {
            return res.status(200).json({ message: "Users Account not found", status: false })
        }

    } catch (error) {
        return res.status(500).json({ message: error.message, status: false })
    }
}
module.exports = { UserSignup, UserLogin }