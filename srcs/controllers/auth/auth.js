exports.UserRegistration = async(req,res)=>{
    const locals ={
           title :" User Registration"
     }

     res.render('users/auth-register',locals);
}

exports.UserLogin = async(req,res)=>{
      const locals ={
           title :" User Login"
     }

     res.render('users/auth-login',locals);
}
exports.EmployeeLogin = async(req,res)=>{

        const locals ={
           title :" Employee Login"
     }

     res.render('users/auth-employee',locals);
}