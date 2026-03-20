require('dotenv').config();
const express = require('express');
const { connectRabbitMQ } = require('./config/rabbitmq');
const { initStudentConsumer } = require('./consumers/student.consumer');

const app = express();
app.use(express.json());

const startServer = async () => {
 
    await connectRabbitMQ();
    
  
    await initStudentConsumer();

    const PORT = process.env.PORT || 3005;
    app.listen(PORT, () => {
        console.log(` Notification Service асаалттай байна. Порт: ${PORT}`);
    });
};

startServer().catch(err => {
    console.error("Сервер асахад ноцтой алдаа гарлаа:", err);
});