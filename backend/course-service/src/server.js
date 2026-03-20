require('dotenv').config();
const express = require('express');
const courseRoutes = require('./routes/course.routes');

const app = express();
app.use(express.json());

app.use('/api/courses', courseRoutes);

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => {
  console.log(` Course Service running on port ${PORT}`);
});