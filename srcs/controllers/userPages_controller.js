
const User_model = require('../models/users');
const Resturant_model = require('../models/resturant');
const ResturantTable_Model = require('../models/ResturantTable');
exports.dashboard = async (req, res) => {
    const locals = {

        title: "User Dashboad"
    }
    const id = req.user.id;
    try {
        const getUser = await User_model.findOne({ _id: id })
        res.render('users/index', { locals, getUser })
    } catch (error) {
        console.log(error.message)
    }

}

exports.Resturants = async (req, res) => {
    const locals = {

        title: "Resturant"
    }
    const id = req.user.id;
    try {
        const getUser = await User_model.findOne({ _id: id })
        res.render('users/Resturants', { locals, getUser })
    } catch (error) {
        console.log(error.message)
    }
}
exports.viewResturant = async(req,res)=>{
     const locals = {

        title: "Resturant"
    }
    const id = req.user.id;
    try {
        const getUser = await User_model.findOne({ _id: id })
        let fetchResturant = await getResturant(id);
        res.render('users/viewResturants', { locals, getUser,fetchResturant })
    } catch (error) {
        console.log(error.message)
    }
}
exports.Membership = async (req, res) => {

    const locals = {

        title: "Resturant Members"
    }
    const id = req.user.id;
    try {
        const getUser = await User_model.findOne({ _id: id })
        res.render('users/membership', { locals, getUser })
    } catch (error) {
        console.log(error.message)
    }
}
function getResturant(id) {
    return Resturant_model.find({ owner: id });
}
exports.ResurantTables = async(req,res)=>{
     const locals = {

        title: "Resturant Tables"
    }
     const id = req.user.id;
    try {
        const getUser = await User_model.findOne({ _id: id })
        const resturant = await getResturant(getUser._id);
        res.render('users/Resturant-tables',{locals,getUser,resturant })
    } catch (error) {
        console.log(error.message)
    }
}

exports.ResurantCategory = async(req,res)=>{
     const locals = {

        title: "Category"
    }
     const id = req.user.id;
    try {
        const getUser = await User_model.findOne({ _id: id })
        const Resturant = await getResturant(getUser._id);
        res.render('users/Resturant-category', { locals, getUser,Resturant })

    } catch (error) {
        console.log(error.message)
    }
}

exports.viewCategory = async(req,res)=>{
     
      const locals = {

        title: "All Category"
    }
     const id = req.user.id;
    try {
        const getUser = await User_model.findOne({ _id: id })
        res.render('users/categoryTable', { locals, getUser})

    } catch (error) {
        console.log(error.message)
    }
}
exports.foodProduct = async(req,res)=>{
     
      const locals = {

        title: "Products"
    }
     const id = req.user.id;
    try {
        const getUser = await User_model.findOne({ _id: id })
        res.render('users/food', { locals, getUser})

    } catch (error) {
        console.log(error.message)
    }
}
exports.viewProduct = async(req,res)=>{
     
      const locals = {

        title: " All Products"
    }
     const id = req.user.id;
    try {
        const getUser = await User_model.findOne({ _id: id })
        res.render('users/viewProducts', { locals, getUser})

    } catch (error) {
        console.log(error.message)
    }
}

exports.qrcode = async(req,res)=>{
     const locals = {

        title: "QRCode"
    }
     const id = req.user.id;
    try {
        const getUser = await User_model.findOne({ _id: id })
        res.render('users/qrcode', { locals, getUser})

    } catch (error) {
        console.log(error.message)
    }
}
exports.logout = async (req, res) => {
    res.clearCookie("jwt_token");
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.render('users/auth-login');
}
