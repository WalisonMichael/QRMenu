const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const connectDB = require('./srcs/config/db');
require('dotenv').config();

const app = express();
const port = process.env.PORT ||8000;
 connectDB();
app.use(cors())
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.use(express.static('public'));
app.set('view engine', 'ejs');

app.use('/', require('./srcs/routes/page_routes'));
app.use('/auth_api/',require('./srcs/routes/auth_Api/authroutes'));
app.use('/api',require('./srcs/routes/apiRoutes'));

app.use((req,res,next)=>{
    
    locals={
        title:"404"
    }
    res.render('menu/404',locals)
    //res.render('pages/app-404',{locals})
})


app.listen(port,()=>{
    console.log(`application listening to http://localhost:${port}`);
})