const Resturant_Model = require('../../models/resturant');
const ResturantMembers_model = require('../../models/resturantMembers');
const User_model = require('../../models/users');
const Table_model = require('../../models/ResturantTable');
const Category_model = require('../../models/category');
const foodProduct_model = require('../../models/products');
const variant_model = require('../../models/productVariant');
const productAddons_model = require('../../models/productAddons');
const bcrypt = require('bcryptjs');
const resturant = require('../../models/resturant');
const ResturantTable = require('../../models/ResturantTable');



function getResturant(ownerID) {
    return Resturant_Model.findOne({ owner: ownerID })
    /// return owner;
}



exports.saveResturant = async (req, res) => {
    try {
        const ownerid = req.user.id;
        const logo = req.file.path;
        const { ResturantName, Slug, Description, Address, Email, Contact } = req.body;
         const baseURL = process.env.BASE_URL;
         const url= `${baseURL}/${Slug}`
        const saveRest = await Resturant_Model.create(
            {
                owner: ownerid,
                name: ResturantName,
                slug: Slug,
                logo: logo,
                url:url,
                description: Description,
                email: Email,
                phone: Contact,
                address: Address
            });
        if (!saveRest) {
            res.status(400).json({
                success: false,
                message: "Data could  not be Inserted"
            });
        } else {
          return  res.status(200).json({
                success: true,
                message: "Resturant Successfully Created",
                data: saveRest
            })
        }

    } catch (err) {
        console.log(err.message);
       return res.status(500).json({
            success: false,
            message: err.message
        });
    }
}
exports.EditResturant = async (req, res) => {
    const { ResturantID, Name, Slug, Email, Phone, Desc } = req.body;
    const ownerId = req.user.id;
    try {

        const editRest = await Resturant_Model.updateOne({ _id: ResturantID, owner: ownerId },
            {
                name: Name,
                slug: Slug,
                description: Desc,
                email: Email, phone: Phone
            });
        if (!editRest) {
            return res.status(402).json({
                success: false,
                message: "Resturant could not be updated"
            })
        }
        return res.status(200).json({
            success: true,
            message: "Resturant updated"
        })
    } catch (err) {
        console.log(err.message);
        return res.status(502).json({
            success: false,
            message: err.message
        })
    }
}
exports.fetchResturant = async (req, res) => {
    const ID = req.user.id;
    let fetchdata = await Resturant_Model.find({ owner: ID });
    if (!fetchdata) {
        return res.status(402).json({
            success: false,
            message: "Resturant not found"
        })
    }
    return res.status(200).json({
        success: true,
        data: fetchdata
    })
}
exports.saveResturantMembers = async (req, res) => {
    const { name, role, email, phone, password } = req.body;
    const id = req.user.id;
    try {
        const checkEmail = await User_model.findOne({ email: email });
        if (checkEmail) {
            return res.status(500).json({
                success: false,
                message: "User Already Exists"
            })
        } else {
            const getresturant = await getResturant(id);
            const ResturantID = getresturant._id;
            const salt = await bcrypt.genSalt(12);
            const encrypt_password = await bcrypt.hash(password, salt);
            const SaveMembers = await User_model.create({

                fullname: name,
                email: email,
                phone: phone,
                password: encrypt_password,
                role: "user"
            })
            if (!SaveMembers) {
                return res.status(500).json({
                    success: false,
                    message: "Could not Save Resturant Member"
                })
            } else {
                const saveResturantMember = await ResturantMembers_model.create({
                    restaurant: ResturantID,
                    user: SaveMembers._id,
                    role: role,
                    invitedBy: id
                })
                if (!saveResturantMember) {
                    res.status(500).json({
                        success: false,
                        message: "resturant Member was not saved"
                    })
                }
                return res.status(200).json({
                    success: true,
                    message: "Member has been successfully save",
                    ResturantMember: saveResturantMember,
                    User: SaveMembers
                })
            }
        }

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }

}

exports.saveTable = async (req, res) => {
    const { slug, tableNumber, tableCapacity, tableName } = req.body;
    console.log(req.body);
    if (slug == '' || tableNumber == '' || tableCapacity == '' || tableName == '') {
        return res.status(401).json({
            success: false,
            message: "Fields cannot be left empty"
        })
    }

    try {

        const getResturant = await Resturant_Model.findOne({ slug: slug });
        if (!getResturant) {

            return res.status(401).json({
                success: false,
                message: "Resturant not found"
            })
        }
        const save_table = await Table_model.create({
            restaurant: getResturant._id,
            tableNumber: tableNumber,
            tableName: tableName,
            capacity: tableCapacity

        });
        if (!save_table) {
            return res.status(401).json({
                success: false,
                message: "Unable to save table"
            })
        } else {
            return res.status(200).json({
                success: true,
                message: "Resturant table saved",
                data: save_table
            })
        }


    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

exports.restaurantCategory = async (req, res) => {
    const { slug, resturantCategory, resturantDescription } = req.body;
    console.log(req.file.path)
    const imageUrl = req.file.path;
    if (!req.file) {
        return res.status(402).json({
            success: false,
            message: "File cannot be empty"
        })
    }
    if (slug == "" || resturantCategory == "" || resturantDescription == "") {
        return res.status(402).json({
            success: false,
            message: "inputs cannot be empty "
        })
    }
    try {
        const Resturant = await Resturant_Model.findOne({ slug: slug });
        if (!Resturant) {
            return res.status(402).json({
                success: false,
                message: "Resturant does not exist"
            })
        }
        const check_for_name = await Category_model.findOne({ slug: slug, name: resturantCategory });
        if (check_for_name) {
            res.status(402).json({
                success: false,
                message: "Category already Exists"
            })
        }
        const saveCategory = await Category_model.create({
            restaurant: Resturant._id,
            name: resturantCategory,
            slug: slug,
            description: resturantDescription,
            image: imageUrl
        });
        if (!saveCategory) {
            res.status(402).json({
                success: false,
                message: "Could not save Resturant"
            })
        } else {
            res.status(200).json({
                success: true,
                message: " Category has been saved",
                data: saveCategory
            })
        }

    } catch (err) {
        console.log(err.message)
        res.status(402).json({
            success: false,
            message: err.message
        })
    }
}

exports.viewCategory = async (req, res) => {
    const ownerid = req.user.id;
    const slug = req.params.getResturant;
    try {
        const Resturant = await getResturant(ownerid)
        if (!Resturant) {
            console.log('Resturant Owner does not exist')
            res.status(402).json({
                success: false,
                message: "Resturant Owner does not exist"
            })
        } else {
            const displaytCat = await Category_model.find({ slug: slug });

            res.status(200).json({
                success: true,
                data: displaytCat

            })
        }
    } catch (err) {
        console.log(err.message);
        res.status(402).json({
            success: false,
            message: err.message
        })
    }
}
exports.viewResturant = async (req, res) => {
    const ownerId = req.user.id;

    const getResturant = await Resturant_Model.find({ owner: ownerId });
    res.status(200).json({
        success: true,
        data: getResturant
    })

}
exports.deleteCategory = async (req, res) => {
    let ownerId = req.user.id;
    id = req.params.id;
    try {
        const checkUser = await User_model.findOne({ _id: ownerId });
        if (!checkUser) {
            res.status(402).json({
                success: false,
                message: "Unauthorized User"
            })
        }
        const deleteCategory = await Category_model.findOneAndDelete({ _id: id });
        if (!deleteCategory) {
            res.status(402).json({
                success: false,
                message: "Unable to delete Category"
            })
        } else {
            res.status(200).json({
                success: true,
                message: "Category deleted"
            })
        }
    } catch (err) {
        console.log(err.message);
        res.status(402).json({
            success: false,
            message: "Data can't be deleted"
        })
    }

}
exports.saveFoodProduct = async (req, res) => {
    const { resturant, category, foodName, description, price, variant } = req.body;
    const ownerId = req.user.id;
    const file = req.file.path;
    try {
        if (resturant == "" || category == "" || foodName == "" || description == "") {
            return res.status(501).json({
                success: false,
                message: "fields cannot be empty"
            });
        }
        const restId = await Resturant_Model.findOne({ owner: ownerId, slug: resturant })
        if (!restId) {
            return res.status(402).json({
                success: false,
                message: "resturant not found"
            })
        }
        const catID = await Category_model.findOne({ restaurant: restId, name: category });
        if (!catID) {
            return res.status(402).json({
                success: false,
                message: "Category not found"
            })
        }
        const checkexists = await foodProduct_model.findOne({ restaurant: restId, name: foodName });
        if (checkexists) {
            return res.status(500).json({
                success: false,
                message: "Product already exists"
            })
        }
        const saveFood = await foodProduct_model.create({
            restaurant: restId._id,
            category: catID._id,
            name: foodName,
            slug: resturant,
            description: description,
            image: file,
            price: price,
            hasVariants: variant

        })
        if (!saveFood) {
            res.status(402).json({
                success: false,
                message: "Unable to save food product"
            })
        }
        res.status(200).json({
            success: true,
            message: "food product save successfully"
        })
    } catch (err) {
        console.log(err.message);
        return res.status(501).json({
            success: false,
            message: err.message
        })
    }
}

exports.getFoodProduct = async (req, res) => {
    const ownerId = req.user.id;
    const { getslug, restID } = req.query


    let getRest = await Resturant_Model.findOne({
        _id: restID,
        slug: getslug,
        owner: ownerId
    })
    if (!getRest) {
        return res.status(404).json({
            success: false,
            message: " Resturant not found"
        })
    }
    let getProduct = await foodProduct_model.find({
        restaurant: getRest._id
    }).populate('category', 'name');
    return res.status(200).json({
        success: true,
        product: getProduct,

    })


}

exports.getSingle_foodProduct = async (req, res) => {
    const productID = req.params.productID;
    try {
        const get_singleProduct = await foodProduct_model.findOne({ _id: productID }).populate('category', 'name');
        if (!get_singleProduct) {
            return res.status(402).json({
                success: false,
                message: "Product not found"
            })
        }
        return res.status(200).json({
            success: true,
            data: get_singleProduct
        })


    } catch (err) {
        return res.status({
            success: false,
            message: err.message
        })
    }
}

exports.EditSingle_foodProduct = async (req, res) => {
    const { productID, name, description, price, availability } = req.body;
    console.log(req.body)
    try {
        let editProduct = await foodProduct_model.updateOne({ _id: productID },
            {
                name: name,
                description: description,
                price: price,
                availability: availability
            });
        if (!editProduct) {
            return res.status(402).json({
                success: false,
                message: "Product not updated"
            })
        }
        return res.status(200).json({
            success: true,
            message: "Product updated successfully"
        })
    } catch (err) {
        console.log(err.message)
        return res.status(504).json({
            success: false,
            message: err.message
        })
    }
}
exports.deleteSingle_foodProduct = async (req, res) => {
    const productID = req.params.productId;
    try {
        let deleteProduct = await foodProduct_model.deleteOne({ _id: productID });
        if (!deleteProduct) {
            return res.status(402).json({
                success: false,
                message: "Unable to delete product"
            })
        }
        return res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        })
    } catch (err) {
        console.log(err.message);
        return res.status(504).json({
            success: false,
            message: err.message
        })
    }
}

exports.addFoodProductVariant = async (req, res) => {
    const productId = req.body.product;
    const categoryId = req.body.category;
    const resturantId = req.body.resturant
    const name = req.body.name;
    const price = req.body.price;
    try {

        const saveVariant = await variant_model.create({
            restaurant: resturantId,
            product: productId,
            name: name,
            price: price

        });

        if (!saveVariant) {
            return res.status(402).json({
                success: false,
                message: "could not save variant"
            })
        }

        return res.status(200).json({
            success: true,
            message: "variant saved"
        })

    } catch (err) {
        return res.status(502).json({
            success: false,
            message: err.message
        })
    }
}
exports.Addons = async (req, res) => {
    const user = req.user.id;
    const { product, resturant, name, price, description } = req.body;

    try {
        const checkUser = await User_model.findOne({ _id: user });
        if (!checkUser) {
            console.log('User Not found')
            return res.status(400).json({
                success: false,
                message: "User not found"
            })
        }
        const saveAddons = await productAddons_model.create({
            restaurant: resturant,
            product: product,
            name: name,
            description: description,
            price: price
        });
        if (!saveAddons) {
            return res.status(400).json({
                success: false,
                message: "Unable to save Add-ons"
            })
        }
        return res.status(200).json({
            success: true,
            message: "Add-on added successfully"
        })
    } catch (err) {
        return res.status(502).json({
            success: false,
            message: err.message
        })
    }

}
exports.fetchProductAddons = async (req, res) => {
    const productID = req.params.productID;
    const fetchAddons = await productAddons_model.find({ product: productID });
    if (!fetchAddons) {
        return res.status(400).json({
            success: false,
            message: "Add-ons not found"
        })
    }
    return res.status(200).json({
        success: true,
        data: fetchAddons

    })

}

exports.deleteAddons = async (req, res) => {
    let addonID = req.params.addonID;
    try {

        const deleted = await productAddons_model.findOneAndDelete({ _id: addonID });
        if (!deleted) {
            return res.status(400).json({
                success: false,
                message: "Unable to delete add-on"
            })
        } 

        return res.status(200).json({
                success:true,
                message:"Add-on deleted successfully"
        })

    } catch (err) {
        return res.json({
            success: false,
            message: "Unable to delete Add-on"
        })
    }
}

exports.updateProductAddon = async (req, res) => {

    const id =req.params.addonID;
    const {
        name,
        groupName,
        description,
        price,
        isRequired,
        maxSelection,
        resturant
    } = req.body;
     
    try {

        if (!name || price === undefined || Number(price) < 0) {
            return res.status(400).json({
                success: false,
                message: 'Valid name and price are required'
            });
        }
        const addon = await productAddons_model.updateOne(
            {
                _id: id,
                restaurant: resturant
            },
            {
                name: name.trim(),
                groupName: groupName.trim(),
                description,
                price: Number(price),
                isRequired: Boolean(isRequired),
                maxSelection: Number(maxSelection) || 0
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!addon) {
            return res.status(404).json({
                success: false,
                message: 'Add-on not found'
            });
        }

        return res.json({
            success: true,
            message: 'Add-on updated successfully',
            data: addon
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: 'Unable to update add-on',
            error: error.message
        });

    }
};

exports.fectchResturantTable = async(req,res)=>{
        console.log(req.params.getResturant);
        const slug = req.params.getResturant;
         const resturant = await Resturant_Model.findOne({slug:slug});
         if(!resturant){
               return res.status(400).json({
                    success:false,
                    message:"Resturant not found"
               })
         }
       const  getTable = await ResturantTable.find({restaurant:resturant._id});
       if(!getTable){
           return res.status(400).json({
                    success:false,
                    message:"Table not found"
               })
       }
        return res.status(200).json({
                success:true,
                 data:getTable
        })
}