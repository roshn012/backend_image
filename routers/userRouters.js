const express = require('express');
const app = express();
const router = express.Router();

router.use(express.json());


const dataset = [
  {
    id: 0,
    imagename: "roshan",
    imageurl: "wwwww",
    imagedetails: "full stack"
  },
  {
    id: 1,
    imagename: "vaishnav",
    imageurl: "kkkkk",
    imagedetails: "mongodb"
  },
  {
    id: 2,
    imagename: "sherin",
    imageurl: "yyyyy",
    imagedetails: "expressjs"
  }
];

router.get("/", (req, res) => {
  res.send(dataset);
});



router.post("/insert", (req, res) => {
  console.log(req.body);
  dataset.push(req.body);
  res.send("Insert successful");
});



router.put("/update/:id", (req, res) => {
  const id = parseInt(req.params.id); 
  const index = dataset.findIndex(item => item.id === id);
  if (index !== -1) {
    dataset[index] = req.body;
    res.send(dataset);
  } else {
    res.status(404).send("Data not found");
  }
});



router.delete("/delete/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = dataset.findIndex(item => item.id === id);
  if (index !== -1) {
    dataset.splice(index, 1);
    res.send(dataset);
  } else {
    res.status(404).send("Data not found");
  }
});

module.exports=router;
