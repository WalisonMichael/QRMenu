const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {

    const token = req.cookies.MemberRole_token;

    if (!token) {

        return res.redirect('/LoginEmployee');

    }

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.member = decoded;

        next();

    } catch (err) {

        res.clearCookie('MemberRole_token');

        return res.redirect('/LoginEmployee');

    }

};

module.exports = protect;