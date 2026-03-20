const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    
    if (!authHeader) {
        return res.status(401).json({ message: "Authorization Header байхгүй байна" });
    }

    // Төгс салгах арга: "Bearer " гэж эхэлсэн бол тасдаж авна, үгүй бол шууд авна
    const token = authHeader.toLowerCase().startsWith('bearer ') 
        ? authHeader.split(' ')[1] 
        : authHeader;

    // Терминал дээр чинь токенийг яг ямар форматтай ирж байгааг харуулна
    console.log("--- ШАЛГАЛТ ---");
    console.log("Full Header:", authHeader);
    console.log("Extracted Token:", token);

    try {
        const decoded = jwt.verify(token.trim(), process.env.JWT_SECRET || 'Azzaya_Super_Secret_Key_2026');
        req.user = decoded;
        next();
    } catch (err) {
        console.log("❌ JWT АЛДАА:", err.message);
        return res.status(403).json({ message: "Token хүчингүй: " + err.message });
    }
};

module.exports = { verifyToken };