const bcrypt = require('bcryptjs');
const User_model = require('../../models/users');
const ResturantMembers_model = require('../../models/resturantMembers');
const jwt = require('jsonwebtoken');
const users = require('../../models/users');
const { dashboard } = require('../userPages_controller');

exports.registerUser = async (req, res) => {
  console.log(req.body);
    const { fullname, email, contact, password } = req.body;
    try {

        if (fullname == "" || email == "" || contact == "" || password == "") {
            res.json.status(400).json({
                success: false,
                message: "all fields must be filled"
            });
        } else {

            const checkEmail = await User_model.findOne({email:email})
            if(checkEmail){
                 res.status(402).json({
                       success:false,
                       message:`${email} already exists`
                 })
            }
            const salt = await bcrypt.genSalt(12);
            const encrypt_password = await bcrypt.hash(password, salt);
            const saved = await User_model.create({ fullname: fullname, email: email, phone: contact, password: encrypt_password });
            if (!saved) {
                res.status(400).json({
                    success: false,
                    message: "could not save data to database"
                });
            } else {
                console.log(saved)
                res.status(200).json({
                    success: true,
                    message: "User has saved successfully",
                    data: saved
                })
            }
        }

    } catch (error) {
        console.log(error.message)
        res.status(400).json({ 
            success:false,
            error: error.message
         })
    }

}

exports.UserLogin = async (req, res) => {
    const email = req.body.email;
    const password = req.body.password
    if (email === '' || password == '') {
        res.status(400).json({
            message: "Empty fields",
            success: false
        })
    } else {
        try {

            const user = await User_model.findOne({ email: email });
            if (!user) {
                return res.status(400).json({
                    success: false,
                    message: "User not found"
                });
            }

            // Compare entered password with hashed password
            const match = await bcrypt.compare(password, user.password);

            if (!match) {
                console.log('inccorect password')
                return res.status(400).json({
                    success: false,
                    message: "Incorrect Password"
                });
            }

            // Generate JWT
            const usertoken = jwt.sign(
                { id: user._id },
                process.env.JWT_SECRET,
                { expiresIn: "2h" }
            );

            // Set cookie
            res.cookie("jwt_token", usertoken, {
                httpOnly: true,
                maxAge: 7200000,
                //  secure: process.env.NODE_ENV === "production",
                //sameSite: "strict"
            });

            return res.json({
                success: true,
                message: "Login successful",
                token: usertoken,
                user: user
            });

        } catch (err) {

            console.log(err.message);

            return res.status(500).json({
                message: "Login Failed"
            });

        }
    }

}

exports.EmployeeLogin = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        res.status(400).json({
            message: "Email and Password are required",
            success: false
        })
    } else {
        try {
            const getEmployee = await User_model.findOne({ email: email.trim().toLowerCase() });
            if (!getEmployee) {
                res.status(500).json({
                    success: false,
                    message: "invalid email"
                })
            } else {
                // finding rsturant Membership
                const getRole = await ResturantMembers_model.findOne({
                    user: getEmployee._id,
                    status: 'active'

                })

                if (!getRole) {
                    return res.status(403).json({
                        success: false,
                        message: "You are not an active member of any restaurant"
                    });
                }
                // Check restaurant status
                if (!getRole.role ||
                    getRole.status !== 'active') {

                    return res.status(403).json({
                        success: false,
                        message: "Restaurant Member account is not active"
                    });

                }

                //check for password
                const MatchPassword = await bcrypt.compare(password, getEmployee.password);
                if (!MatchPassword) {
                    res.status(500).json({
                        success: false,
                        message: "Password does not Match"
                    })
                } else {

                    //get Employee role 
                    const role = getRole.role;
                    const RestToken = jwt.sign({
                        userId: getEmployee._id,
                        membershipId: getRole._id,
                        resturantId: getRole.restaurant._id,
                        role: role
                    }, process.env.JWT_SECRET, {
                        expiresIn: '1d'
                    })
                    res.cookie("MemberRole_token", RestToken, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 });
                    // Role-based dashboard
                    const dashboards = {

                        Manager: '/Manager/Dashboard',

                        Cashier: '/Cashier/Dashboard',

                        Waiter: '/Waiter/Dashboard',

                        Kitchen_staff: '/Kitchen/Dashboard'

                    };
                    console.log(getEmployee + "\n" + getRole);


                    res.status(200).json({
                        success: true,
                        role: role,
                        redirect:dashboard[role]

                    })
                }

            }

        } catch (err) {
            console.log(err.message);
            res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }
}