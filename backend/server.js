const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();
app.use(express.json());
const port = 3000;

app.use(cors());
// ________________ DATABASE CONNECTION ________________
const db = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'EPMS'
});

db.connect((err)=>{
    if(err){
        console.log('database fail');
    }
    else{
        console.log('Database connect');
    }
});
// ______________________ DEPARTMENT POST ___________________
app.post('/api/department',(req,res)=>{
    const {departmentcode, departmentname, glossysalary} = req.body
    db.query('INSERT INTO department (departmentcode,departmentname,glossysalary) VALUES(?,?,?)',
        [departmentcode,departmentname,glossysalary],
        (err)=>err ? res.status(404).json({error:err.message}) : res.json({message:'department added'})
    );
});


//_______________ DEPARTMENT GET ALL __________________
app.get('/api/department',(req,res)=>{
    db.query('SELECT * FROM department',(err,results)=>{
        if(err || results.length===0) return res.status(500).json({error:"not found"});
        res.json(results);
    })
})


//_______________________ DEPARTMENT GET ONE _______________________-
app.get('/api/department/:departmentcode',(req,res)=>{
    const {departmentcode} =req.params
    db.query('SELECT * FROM department WHERE departmentcode =?',[departmentcode],(err,results)=>{
        if(err || results.length===0) return res.status(404).json({error:err.message})
            res.json(results);
    })
})



// __________________________ DEPARTMENT DELETE ____________________________
app.delete('/api/department/:departmentcode',(req,res)=>{
    const {departmentcode} =req.params;
    db.query('DELETE FROM department WHERE departmentcode=?',[departmentcode],(err,results)=>{
        if(err || results.affectedRows===0) return res.status(404).json({error:"NOT FOUND "});
        res.json({massage:'department deleted done'});
    })
})


//______________________________ DEPARTMENT UPDATE ___________________________
app.put('/api/department/:departmentcode',(req,res)=>{
    const {departmentname,glossysalary} =req.body;
    const {departmentcode} = req.params;
    db.query('UPDATE department SET departmentname = ?, glossysalary = ? WHERE departmentcode = ?',[departmentname,glossysalary,departmentcode],(err, results)=>{
        if(err) return res.status(500).json({error:err.message});
        if(results.affectedRows === 0) return res.status(404).json({message:'department not found'});
        res.json({message:'department updated'})
    })
})

//_________________ EMPLOYEE  POST_______________________
app.post('/api/employee',(req,res)=>{
const {departmentcode,firstname,lastname,position,address,telephone,gender,hiredate} = req.body
db.query('INSERT INTO employee (departmentcode,firstname,lastname,position,address,telephone,gender,hiredate) VALUES(?,?,?,?,?,?,?,?)',
    [departmentcode,firstname,lastname,position,address,telephone,gender,hiredate],
    (err)=>err ? res.status(404).json({error:err.message}) : res.json({message:'employee added'}))
})


//_____________________ EMPLOYEEE GET ALL _____________________
app.get('/api/employee',(req,res)=>{
    db.query('SELECT * FROM employee',(err,results)=>err ? res.status(404).json({error:err.massage}) : res.json(results))
})

// _______________________ EMPLOYEE GET ONE ______________________________
app.get('/api/employee/:employeenumber',(req,res)=>{
    const {employeenumber} =req.params
    db.query('SELECT * FROM employee WHERE employeenumber=?',[employeenumber],(err,results)=>{
        if(err || results.length===0) return res.status(404).json({error:err.message});
        res.json(results);
    })
})

// _____________________ EMPLOYEE DELETE ____________________________
app.delete('/api/employee/:employeenumber',(req,res)=>{
    const {employeenumber}=req.params;
    db.query('DELETE FROM employee WHERE employeenumber=?',[employeenumber],(err,results)=>{
        if(err || results.affectedRows===0){
            return res.status(404).json({error:err.message});
        } 
        res.json({message:'employee deleted done'});
    })
})



// _______________________________ EMPLOYEE UPDATE ______________________________
app.put('/api/employee/:employeenumber',(req,res)=>{
    const {departmentcode,firstname,lastname,position,address,telephone,gender,hiredate} = req.body;
    const {employeenumber}= req.params;
    db.query('UPDATE employee SET departmentcode=?,firstname=?,lastname=?,position=?,address=?,telephone=?,gender=?,hiredate=? WHERE employeenumber=?',
        [departmentcode,firstname,lastname,position,address,telephone,gender,hiredate,employeenumber],
        (err,results)=>{
            if(err) return res.status(500).json({error:err.message})
                if(results.affectedRows===0) return res.status(404).json({message:'Not Found'});
            res.json({massage:'Updated done for employee'})
        }
    )
})



//___________________ SALARY POST _________________________
app.post('/api/salary',(req,res)=>{
    const {employeenumber,month,totaldeduction} = req.body;
    db.query(`
        SELECT d.glossysalary
        FROM employee e
        JOIN department d ON e.departmentcode = d.departmentcode
        WHERE e.employeenumber = ?
        `,[employeenumber],(err,rows)=>{
            if(err) return res.status(500).json({error:err.message});
            if(rows.length===0) return res.status(404).json({message: 'Employee not found'});
            const gloss = rows[0].glossysalary;
            const netsalary = (gloss-totaldeduction)* month;

            db.query(`
                INSERT INTO salary (employeenumber, month, totaldeduction, netsalary)
            VALUES (?, ?, ?, ?)
                `,[employeenumber,month,totaldeduction,netsalary],(err,results)=> err ? res.status(404).json({error:err.message}) : res.json({message:'salary added', netsalary}))
        })
})


// _________________________ SALARY GET ALL JOIN _________________________
app.get('/api/salary',(req,res)=>{
    db.query('SELECT s.salaryid,s.month,s.totaldeduction, s.netsalary, d.glossysalary, d.departmentname, e.firstname, e.lastname FROM salary s JOIN employee e ON s.employeenumber = e.employeenumber JOIN department d ON e.departmentcode = d.departmentcode',
    (err,results)=>err ? res.status(500).json({error:err.message}) : res.json(results))
})

// ______________________ SALARY GET ONE JOIN __________________________
app.get('/api/salary/:salaryid',(req,res)=>{
    const {salaryid} =req.params;
    db.query(`
        SELECT s.salaryid,s.month,s.totaldeduction, s.netsalary, d.glossysalary, d.departmentname, e.firstname, e.lastname FROM salary s JOIN employee e ON s.employeenumber = e.employeenumber JOIN department d ON e.departmentcode = d.departmentcode WHERE salaryid=?`,
        [salaryid],(err,results)=>{
            if(err || results.length===0) return res.status(404).json({message:"no found"})
                res.json(results)
        })
})

// ________________ SALARY UPDATE __________________________

app.put('/api/salary/:salaryid',(req,res)=>{
    const { month, totaldeduction } = req.body;
    const { salaryid } = req.params;

    db.query(`
        SELECT 
            s.salaryid,
            s.employeenumber,
            d.glossysalary
        FROM salary s
        JOIN employee e ON s.employeenumber = e.employeenumber
        JOIN department d ON e.departmentcode = d.departmentcode
        WHERE s.salaryid = ?
    `,[salaryid],(err,rows)=>{
        if(err) return res.status(500).json({error:err.message});
        if(rows.length === 0) return res.json({message:'no record found'});

        const gloss = rows[0].glossysalary;

        const netsalary = (gloss - totaldeduction) * month;

        db.query(`
            UPDATE salary 
            SET month=?, totaldeduction=?, netsalary=? 
            WHERE salaryid=?
        `,[month, totaldeduction, netsalary, salaryid],
        (err)=>{
            if(err) return res.status(500).json({error:err.message});

            res.json({
                message:'salary updated successfully',
                netsalary
            });
        });
    });
});


// ____________________ SALARY DELETE ____________________________

app.delete('/api/salary/:salaryid',(req,res)=>{
    const {salaryid} = req.params
    db.query('DELETE FROM salary WHERE salaryid=?',[salaryid],(err,results)=>{
        if(err || results.affectedRows===0) return res.status(404).json({error:err.message});
        res.json({message:'salary done deleted'})
    })
})

// ______________ SERVER IS RUNNING ____________________

app.listen(port,()=>{
    console.log(`server is running at http://localhost:${port}`);
})