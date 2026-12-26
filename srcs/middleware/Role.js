const RoleAuth = (...roles)=>{

    return (req,res,next)=>{
         if(!req.member){
            return res.redirect('/LoginEmployee');
         }

         if(!roles.includes(req.member.role)){
             return res.status(403).render('errors/403')
         }
         next();
    };
}
module.exports = RoleAuth;