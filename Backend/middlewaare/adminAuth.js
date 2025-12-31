import jwt from 'jsonwebtoken'

const adminAuth = async (req, res, next) => {
    try {
        // Change req.body to req.headers
        const { token } = req.headers; 
        
        if (!token) {
            return res.json({ success: false, message: 'Not authorized' });
        }

        const token_decode = jwt.verify(token, process.env.JWT_SECRET);

        // Security Note: Usually you verify the payload contents, 
        // ensure your token was signed with this exact string.
        if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
            return res.json({ success: false, message: 'Not authorized' });
        }
        
        next();
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

export default adminAuth