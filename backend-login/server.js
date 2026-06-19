import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());


//rota de teste
app.get('/',(req,res)=>{
    res.send('servidor rodando')
})

//rota login
app.post('/login',(req, res)=>{
    const {email,senha } = req.body;

    if (email === 'lucas@gmail.com' && senha === '123456'){
        res.json({sucesso:true})
      
    }else{
          res.json({sucesso: false})
    }
})

app.listen(3001,()=>{
    console.log("Rodando na porta 3001")
})