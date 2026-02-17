import jwt from 'jsonwebtoken';
const isAuth=async(req,res,next)=>{
    try {
        const token=req.cookies.token;
        console.log('Auth check - Token:', token ? 'Present' : 'Missing');
        console.log('Cookies:', req.cookies);
        
        if(!token){
            console.log('No token found in cookies');
            return res.status(401).json({message:"token not found - please log in"});
        }
        const verifyToken=await jwt.verify(token,process.env.JWT_SECRET);
        console.log('Token verified for userId:', verifyToken.userId);
        req.userId=verifyToken.userId;
        next();
    } catch (error) {
        console.error('Auth error:', error.message);
        return res.status(401).json({message:"auth failed - please log in"});
        
    }
}
export default isAuth;