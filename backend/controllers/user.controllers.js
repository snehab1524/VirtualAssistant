import User from '../models/user.model.js';
import uploadOnCloudinary from '../config/cloudinary.js';
import fs from 'fs';
import geminiResponse from '../gemini.js';
import moment from 'moment';

export const getCurrentUser = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        console.error('Error fetching current user:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const updateAssistant = async (req, res) => {
    try {
        const { assistantName, imageUrl } = req.body;
        let assistantImage;
        if (req.file) {
            assistantImage = await uploadOnCloudinary(req.file.path);
            fs.unlinkSync(req.file.path); // Remove the uploaded file after uploading to cloudinary
        } else {
            assistantImage = imageUrl;
        }
        const user = await User.findByIdAndUpdate(req.userId, {
            assistantName: assistantName,
            assistantImage: assistantImage
        }, { new: true, upsert: true }).select('-password');
        res.status(200).json(user);


    } catch (error) {
        console.error('Error updating assistant:', error);
        res.status(500).json({ message: 'Internal server error' });

    }
}
export const askToAssistant = async (req, res) => {
    try {
        const {command} = req.body;
        const user=await User.findById(req.userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        user.history.push(command);
        await user.save();
        const userName=user.username || "Unknown";

        const assistantName=user.assistantName || "Virtual Assistant";
        const gemResult = await geminiResponse(command,assistantName,userName);
        const type=gemResult.type;

        console.log('Processing command:', command, 'Type:', type, 'Response:', gemResult.response);

        switch(type){
            case 'get_date':
                return res.json({
                    type,userInput:gemResult.userInput,
                    response:`Today's date is ${moment().format('YYYY-MM-DD')}`
                });
            case 'get_time':
                return res.json({
                    type,userInput:gemResult.userInput,
                    response:`Current time is ${moment().format('HH:mm:ss')}`
                });
            case 'get_day':
                return res.json({
                    type,userInput:gemResult.userInput,
                    response:`Today is ${moment().format('dddd')}`
                });

            case 'get_month':
                return res.json({
                    type,userInput:gemResult.userInput,
                    response:`Current month is ${moment().format('MMMM')}`
                });
            case 'google_search':
            case 'youtube_search':
            case 'youtube_play':
            case 'calculator_open':
            case 'instagram_open':
            case 'facebook_open':
            case 'weather-show':
            case 'general':
               return res.json({
                type,userInput:gemResult.userInput,
                response:gemResult.response
               })
            default:
               return res.status(400).json({message:"I didnt understand your command"});


        }
        


        
    } catch (error) {
       console.error('askToAssistant error:', error.message, error);
       return res.status(500).json({message:"ask assistant error: " + error.message});
        
    }
}
   