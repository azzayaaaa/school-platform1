const redis = require('redis');
const amqp = require('amqplib');


const redisClient = redis.createClient({ 
    url: process.env.REDIS_URL || 'redis://localhost:6379' 
});
redisClient.connect().catch(err => console.log('Redis холболтын алдаа:', err));

let channel;
const initRabbit = async () => {
    try {
        const conn = await amqp.connect(process.env.RABBITMQ_URL || 'amqp://localhost:5672');
        channel = await conn.createChannel();
        await channel.assertQueue('student.created', { durable: true });
        console.log(" Student Service: RabbitMQ холбогдлоо.");
    } catch (e) {
        console.log(' RabbitMQ холболтын алдаа:', e.message);
    }
};

module.exports = { 
    redisClient, 
    initRabbit, 
    getChannel: () => channel 
};