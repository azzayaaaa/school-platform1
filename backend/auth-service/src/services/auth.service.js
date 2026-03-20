const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../lib/prisma');

class AuthService {
  async register(data) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    return await prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        role: data.role || 'STUDENT'
      }
    });
  }

  async login(email, password) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error('Хэрэглэгч олдсонгүй');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error('Имэйл эсвэл нууц үг буруу');

   
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET || 'Azzaya_Super_Secret_Key_2026',
      { expiresIn: '24h' }
    );

    return { token, user };
  }
}

module.exports = new AuthService();