import express from 'express';
import users from './user.json' with {type: "json"};
import fs from 'fs';

const PORT = 3000;

const app = express();
//app.use(express.urlencoded({extended:true}));


// app.methodName(path, handler) Syntax 

// app.get("/", (req, res) => {
//     res.send("Hello World!");
// })

// app.get("/users", (req, res) => {
//     res.json(users);
// });




// app.get("/", (req, res) => {
//      console.log(res);
// });



// app.get("/api/users",(req,res) => {
//     res.send(users);
// });


// app.get("/api/users/:id", (req, res) => {
//     const id = Number(req.params.id);
    
//     if(id > users.length) return null;

//     const user = users.find((user) => user.id === id)
//     res.json(user);
//     console.log(req.params);
//     console.log(user);
// });




// app.get("/api/users", (req, res) => {

//     let filterData = users;
//     const {first_name, last_name, email, gender, city} = req.query;
    
//     if(first_name){
//     filterData  = users.filter((user) => user.first_name === first_name);
//     }

//     if(last_name){
//     filterData  = users.filter((user) => user.last_name === last_name);
//     }

//     if(email){
//     filterData  = users.filter((user) => user.email === email);
//     }

//     if(gender){
//     filterData  = users.filter((user) => user.gender === gender);
//     }

//     if(city){
//     filterData  = users.filter((user) => user.city === city);
//     }

//     return res.json(filterData);
// });



// app.delete("/api/users/delete-user/:id", (req, res) => {
//     const id = Number(req.params.id)//Conversion into number

//     fs.readFile('./user.json', 'utf8', (err, data) =>{
//         if (err){
//             console.log('Error readig file: ', err);
//         return;
//         }

//         let jsonArray = JSON.parse(data);//remving the double inverted

//         const isExistUser = jsonArray.some((user) => user.id);

//         if(!isExistUser){
//             return res.status(404).json("User not found")
//         }
        
//         jsonArray = jsonArray.filter((user) => user.id !== id);

//         fs.writeFile('./user.json',JSON.stringify(jsonArray), (err) => {
//             if(err){
//                 console.error("Error writing file: ",err);
//                 return;
//             }
//         console.log("File Written Successfully!!");
//         res.json("User deleted Successfully")
//         });
//     });
// });


// app.post('/api/users/create-user', (req,res) => {
//     const body = req.body;
//     console.log(body);

//     users.push({id: users.length + 1, ...body});

//     fs.writeFile('./user.json',JSON.stringify(users), (err) => {
//         if(err){
//             console.error("Error writing file: ",err);
//             return;
//         }
//         console.log("File Written Successfully!!");
//         res.json("User created Successfully")
//     });
// })





// app.patch("/api/users/update-user/:id", (req, res) => {
//     const id = Number(req.params.id)//Conversion into number
//     const body = req.body;
//     console.log(body);

//     fs.readFile('./user.json', 'utf8', (err, data) =>{
//         if (err){
//             console.log('Error readig file: ', err);
//             return;
//         }

//         let jsonArray = JSON.parse(data);//remving the double inverted

//         const index = jsonArray.findIndex((user) => user.id === id);

//         if(index === -1){
//             return res.status(404).json("User not found");
//         }
        
//         jsonArray[index] = {...jsonArray[index], ...body};
//         console.log(jsonArray);
        
//         fs.writeFile('./user.json',JSON.stringify(jsonArray), (err) => {
//             if(err){
//                 console.error("Error writing file: ",err);
//                 return;
//             }
//         console.log("File Update Successfully!!");
//         res.json("User Update Successfully")
//         });
//     });
// });







// app.put("/api/users/update-user/:id", (req,res) => {
//     const id = Number(req.params.id);
//     const body = req.body
//     // console.log(id);

//     if(Object.keys(body).length < 5) return res.status(400).json("not possible in put request")

//     fs.readFile('./user.json', 'utf8', (err, data) => {
//         if(err){
//         console.error('Error reading file:', err)
//         return;
//         }

//         let jsonArray = JSON.parse(data);

//         const index = jsonArray.findIndex((user) => user.id === id);

//         if(index === -1){
//             return res.status(404).json("user not found");
//         }

//         jsonArray[index] = {...jsonArray[index], ...body}; 

//         fs.writeFile('./user.json', JSON.stringify(jsonArray), (err) => {
//             if (err) {
//                 console.error('Error writing file:', err);
//                 return;
//             }

//             console.log('File updated successfully!');
//             res.json("user updated successfully");
//         });
//     });
// });






// app.patch("/api/users/update-user/:id", (req, res) => {
//     const id = Number(req.params.id)//Conversion into number
//     const body = req.body;
//     console.log(body);

//     fs.readFile('./user.json', 'utf8', (err, data) =>{
//         if (err){
//             console.log('Error readig file: ', err);
//             return;
//         }

//         let jsonArray = JSON.parse(data);//remving the double inverted

//         const index = jsonArray.findIndex((user) => user.id === id);

//         if(index === -1){
//             return res.status(404).json("User not found");
//         }
        
//         jsonArray[index] = {...jsonArray[index], ...body};
//         console.log(jsonArray);
        
//         fs.writeFile('./user.json',JSON.stringify(jsonArray), (err) => {
//             if(err){
//                 console.error("Error writing file: ",err);
//                 return;
//             }
//         console.log("File Update Successfully!!");
//         res.json("User Update Successfully")
//         });
//     });
// });


// const loginMiddleware = function (req,res,next) {
//     let loggedInDetails = false;
//     if(loggedInDetails){
//         console.log("user logged in");
//         next();
//     }
//     else{
//         res.json("details not match")
//     }
// }

// const authMiddleware = function (req,res,next) {
//     console.log('Authentication done')
//     next()
// }
// const validMiddleware = function (req,res,next) {
//     console.log('Validation done')
//     next()
// }

// app.use(loginMiddleware)
// app.use(authMiddleware)
// app.use(validMiddleware)

// app.get("/profile", (req,res) => {
//     console.log("profile page");
//     res.json("profile page")
// })

// app.listen(PORT, () => {
//     console.log("Server is running on", PORT);
// });








// const sampleMiddleWare = (req, res, next) => {
//     console.log("Sample middleware is here");
//     next()
// }

// app.use(sampleMiddleWare);

// app.get("/login", (req, res) => {
//     console.log("Login done");
//     res.send("Code executed");
    
// })

// app.get("/logout", (req, res) => {
//     console.log("Logout done");
//     res.send("Code executed");    
// })





const sampleMiddleware = (req, res, next) => {
    console.log("Sample middleware is here");
    next()
}


// controller
const register = (req, res)=>{
    console.log("register controller is here ");
    res.send("code executed")    
}

// route 
const authRouter = express.Router();
authRouter.route("/register").get(sampleMiddleware , register)


// index.js
app.use("/api/auth" , authRouter);

app.listen(PORT, () => {
    console.log("Server is running on", PORT);
});









