const prisma = require('../lib/prisma');
const { redisClient, getChannel } = require('../lib/clients');

const resolvers = {
  Query: {
    students: async () => {

      const cached = await redisClient.get('all_students');
      if (cached) return JSON.parse(cached);


      const students = await prisma.student.findMany();
      

      await redisClient.setEx('all_students', 300, JSON.stringify(students));
      return students;
    }
  },
  Mutation: {
    createStudent: async (_, { name, email }) => {
      const student = await prisma.student.create({ data: { name, email } });

      const channel = getChannel();
      if (channel) {
        channel.sendToQueue('student.created', Buffer.from(JSON.stringify(student)));
      }

    
      await redisClient.del('all_students');
      return student;
    }
  }
};

module.exports = resolvers;