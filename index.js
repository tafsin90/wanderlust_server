// const dns = require("node:dns");
// dns.setServers(["8.8.8.8", "8.8.4.4"]);

const { MongoClient, ObjectId } = require("mongodb");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { createRemoteJWKSet, jwtVerify } = require("jose-cjs");

dotenv.config();
const port = process.env.PORT;
const app = express();
app.use(cors());
app.use(express.json());

const client = new MongoClient(process.env.MONGODB_URI);

// Middleware
const verifyToken = async (req, res, next) => {
  const authHeader = req?.headers.authorization;
  if (!authHeader) {
    return res.status(401).send({ message: "Unauthorized access" });
  }
  // console.log(authHeader);
  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).send({ message: "Unauthorized access" });
  }
  // console.log(token);

  try {
    const JWKS = createRemoteJWKSet(
      new URL(`${process.env.CLIENT_URL}/api/auth/jwks`),
    );
    const { payload } = await jwtVerify(token, JWKS, {
      issuer: `${process.env.CLIENT_URL}`, // Should match your JWT issuer, which is the BASE_URL
      audience: `${process.env.CLIENT_URL}`, // Should match your JWT audience, which is the BASE_URL by default
    });
    console.log(payload);
    next();
  } catch (error) {
    return res.status(401).send({ message: "Unauthorized access" });
  }
};

async function connectToMongoDB() {
  try {
    // await client.connect();
    console.log("You successfully connected to MongoDB!");

    const db = client.db("wonderlust");
    const destinationsCollection = db.collection("destinations");
    const bookingCollection = db.collection("bookings");


    app.get("/featured", async(req, res) => {
      const result = await destinationsCollection.find().limit(3).toArray() ;
      res.send(result);
    })

    app.get("/destination", async (req, res) => {
      const result = await destinationsCollection.find().toArray();
      res.send(result);
    });
    app.post("/destination", async (req, res) => {
      const destinationData = req.body;
      // console.log(destinationData);
      const result = await destinationsCollection.insertOne(destinationData);
      res.send(result);
    });

    app.get("/destination/:id", verifyToken, async (req, res) => {
      const { id } = req.params;
      const result = await destinationsCollection.findOne({
        _id: new ObjectId(id),
      });
      res.send(result);
    });
    app.patch("/destination/:id", async (req, res) => {
      const { id } = req.params;
      const updatedData = req.body;
      const result = await destinationsCollection.updateOne(
        { _id: new ObjectId(id) },
        { $set: updatedData },
      );
      res.send(result);
    });

    app.delete("/destination/:id", async (req, res) => {
      const { id } = req.params;
      const result = await destinationsCollection.deleteOne({
        _id: new ObjectId(id),
      });
      res.send(result);
    });

    app.get("/mybookings/:userId", async (req, res) => {
      const { userId } = req.params;
      const result = await bookingCollection.find({ userId: userId }).toArray();
      // line 64: 1st userId is database e field-Name : 2nd userId is from params(line 63)
      res.send(result);
    });
    app.post("/booking", verifyToken, async (req, res) => {
      const bookingData = req.body;
      const result = await bookingCollection.insertOne(bookingData);
      res.send(result);
    });
    app.delete("/mybookings/:id", async (req, res) => {
      const { id } = req.params;
      const result = await bookingCollection.deleteOne({
        _id: new ObjectId(id),
      });
      res.send(result);
    });

    return client;
  } catch (err) {
    console.dir(err);
  }
}
// Call this only when your application terminates
//  async function disconnectFromMongoDB() {
//   await client.close();
// }
connectToMongoDB(); 

app.get("/", (req, res) => {
  res.send("server is running");
});

app.listen(port, () => {
  console.log(`server running on ${port}`);
});
