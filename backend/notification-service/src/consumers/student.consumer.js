const { getChannel } = require('../config/rabbitmq');

const initStudentConsumer = async () => {
    try {
        const channel = getChannel();
        const queue = 'student.created';

    
        await channel.assertQueue(queue, { durable: true });

        console.log(`[*] '${queue}' дарааллыг сонсож байна...`);

        channel.consume(queue, (msg) => {
            if (msg !== null) {
                const student = JSON.parse(msg.content.toString());
                
                console.log("\n-------------------------------------------");
                console.log(" [ШИНЭ МЭДЭГДЭЛ ИРЛЭЭ]");
                console.log(`ID: ${student.id}`);
                console.log(`Оюутны нэр: ${student.name}`);
                console.log(`Имэйл хаяг: ${student.email}`);
                console.log("-------------------------------------------\n");


                channel.ack(msg);
            }
        });
    } catch (error) {
        console.error("Consumer-ийг асаахад алдаа гарлаа:", error.message);
    }
};

module.exports = { initStudentConsumer };