const amqp = require('amqplib');

let channel;

const connectRabbitMQ = async () => {
    try {
        const connection = await amqp.connect(process.env.RABBITMQ_URL || 'amqp://localhost:5672');
        channel = await connection.createChannel();
        console.log(" Notification Service: RabbitMQ-тэй холбогдлоо.");
        return channel;
    } catch (error) {
        console.error(" RabbitMQ холболтын алдаа:", error.message);
        process.exit(1);
    }
};

const getChannel = () => {
    if (!channel) throw new Error("RabbitMQ channel хараахан үүсээгүй байна!");
    return channel;
};

module.exports = { connectRabbitMQ, getChannel };