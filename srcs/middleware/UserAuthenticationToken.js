const jwt  = require("jsonwebtoken");


 const verify_token = (req,res,next) =>{
    
  const token = req.cookies.jwt_token;
  
  if(!token){
     return res.redirect("/Login");
  }else{
       jwt.verify(token, process.env.JWT_SECRET,(err,decoded)=>{
          if(err){
              return res.redirect("/Login");
          }
          else{
               
                req.user = decoded;
                next();
          }
       })
  }

   
}   

module.exports = verify_token