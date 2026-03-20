const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('123456', 10);

  console.log('Seed эхэлж байна...');

  // 'name' талбарыг хаслаа, учир нь чиний Schema-д байхгүй байна
  const users = [
    { email: 'admin@school.com', role: 'ADMIN' },
    { email: 'teacher@school.com', role: 'TEACHER' },
    { email: 'student@school.com', role: 'STUDENT' }
  ];

  for (const u of users) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        email: u.email,
        role: u.role,
        password: hashedPassword,
      },
    });
  }

  console.log('✅ Амжилттай 3 хэрэглэгч нэмэгдлээ. Нууц үг: 123456');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });