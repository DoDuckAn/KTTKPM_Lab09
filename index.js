const express=require('express');
const axios=require('axios');
const app=express();

const PORT=3000;

app.use(express.json());
app.post('/api/register',async(req,res)=>{
    const {username,password}=req.body;
    const result=await axios.post('http://192.168.137.72:8081/register',{username,password});
    if(result.status===201){
        res.json({message:'Registration successful'});
    }
    else{
        res.status(400).json({message:'Registration failed'});
    }
});

app.post('/api/login',async(req,res)=>{
    const {username,password}=req.body;
    const verify=await axios.post('http://192.168.137.72:8081/login',{username,password});
    if(verify.status===200){
        res.json({message:'Login successful'});
    }
    else{
        res.status(401).json({message:'Invalid credentials'});
    }
})

app.post('/api/booking',async(req,res)=>{
    const {userId,tourId}=req.body;
    const user=await axios.get("getuserbyid/${userId}");
    if(!user){
        res.status(404).json({message:'User not found'});
    }
    
    const tour=await axios.get("gettourbyid/${tourId}");
    if(!tour){
        res.status(404).json({message:'Tour not found'});
    }

    const booking=await axios.post('/createbooking',{userId,tourId});
    if(!booking){
        res.status(500).json({message:'Booking failed'});
    }

    const payment=await axios.post('/processpayment',{userId,tourId});
    if(!payment){
        res.status(500).json({message:'Payment failed'});
    }

    res.status(200).json({message:'Payment successful'});    
});

app.get('/api/tours',async(req,res)=>{
    const tours=await axios.get('http://192.168.137.233:8082/tours');
    if(!tours){
        res.status(500).json({message:'Failed to retrieve tours'});
    }
    res.status(200).json(tours.data);
});

app.get('/api/tours/:id',async(req,res)=>{
    const tourId=req.params.id;
    const tourData=await axios.get("http://192.168.137.233:8082/tours/${tourId}");
    if(!tourData){
        res.status(404).json({message:'Tour not found'});
    }

    res.status(200).json(tourData.data);
});

app.listen(PORT||3000,()=>{
    console.log(`Server running on port ${PORT}`);
});