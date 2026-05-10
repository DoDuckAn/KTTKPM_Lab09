const express=require('express');
const axios=require('axios');
const app=express();

const PORT=3000;

app.use(express.json());
app.post('/api/register',async(req,res)=>{
    try {
        const {username,password}=req.body;
        await axios.post('http://192.168.137.72:8081/register',{username,password});
        return res.status(201).json({message:'Registration successful'})
    } catch (error) {
        return res.status(400).json({message:'Registration failed'});
    }
});

app.post('/api/login',async(req,res)=>{
    try {
        const {username,password}=req.body;
        await axios.post('http://192.168.137.72:8081/login',{username,password});
        return res.json({message:'Login successful'});
    } catch (error) {
        return res.status(401).json({message:'Invalid credentials'});
    }
})

app.post('/api/booking',async(req,res)=>{
    const {userId,tourId}=req.body;
    try {
        await axios.get(`http://192.168.137.72:8081/users/${userId}`);
    } catch (error) {
        return res.status(404).json({message:'User not found'});
    }
    
    try {
        await axios.get(`http://192.168.137.233:8082/tours/${tourId}`);
    } catch (error) {
        return res.status(404).json({message:'Tour not found'});
    }

    try{
        await axios.post('/createbooking',{userId,tourId});
    }
    catch(error){
        return res.status(500).json({message:'Booking failed'});
    }

    try {
        await axios.post('/processpayment',{userId,tourId});
        return res.status(200).json({message:'Payment successful'});     
    } catch (error) {
        return res.status(500).json({message:'Payment failed'});
    } 
});

app.get('/api/tours',async(req,res)=>{
    try {
        const tours=await axios.get('http://192.168.137.233:8082/tours');
        return res.status(200).json(tours.data);
    } catch (error) {
        return res.status(500).json({message:'Failed to retrieve tours'});
    }
});

app.get('/api/tours/:id',async(req,res)=>{
    try {
        const tourId=req.params.id;
        const tourData=await axios.get(`http://192.168.137.233:8082/tours/${tourId}`);
        return res.status(200).json(tourData.data);
    } catch (error) {
        return res.status(404).json({message:'Tour not found'});
    }
});

app.listen(PORT||3000,()=>{
    console.log(`Server running on port ${PORT}`);
});