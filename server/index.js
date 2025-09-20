
const express = require('express');
const mongoose=require('mongoose')
const cors = require('cors');
const EmployeeModel = require('./Models/Employee')
const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect("mongodb://127.0.0.1:27017/employee")

app.post('/register',(req,res))
{
 EmployeeModel.create(res.body)
 .then(employees => res.json(employess))
 .catch(err=>res.json(err))

}

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
