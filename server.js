const express = require('express');
const app = express();
const PORT = 8080;

app.get('/', (req, res) => {
  res.send('Hello from Docker Container deployed on Kubernetes via Jenkins! 🚀');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});