const amqp = require('amqplib');

let channel;
exports.initRabbit = async () => {
    try {
        const conn = await amqp.connect(process.env.RABBITMQ_URL);
        channel = await conn.createChannel();
        await channel.assertQueue('student.created');
    } catch (e) {
        console.log("RabbitMQ Error:", e.message);
    }
};

exports.publishEvent = (data) => {
    if (channel) channel.sendToQueue('student.created', Buffer.from(JSON.stringify(data)));
};