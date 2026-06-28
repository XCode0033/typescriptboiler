import express, { Request, Response } from "express";
import bodyParser, { BodyParser } from "body-parser";
import methodOverride from "method-override";
import path from "path";

const PORT = 3003;
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../src/views"));
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.json());
app.use(methodOverride("_method"));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
