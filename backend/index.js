require("dotenv").config();
const express = require("express");
const cors = require("cors");
const session = require("express-session");

const app = express();
app.use(cors({ origin: "http://localhost:3001", credentials: true }));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set("json replacer", (key, value) =>
    ["password", "salt"].includes(key) ? undefined : value
);

if (!process.env.KEYS) throw new Error("Define KEYS en backend/.env para iniciar la sesión.");
app.use(session({
    name: "session",
    secret: process.env.KEYS,
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 86400000, httpOnly: true, sameSite: "lax" },
}));

app.use("/", require("./routes/RutasUsuarios"));
app.use("/", require("./routes/rutasProducto"));
app.use("/", require("./routes/RutasVentas"));

if (require.main === module) {
    const port = process.env.PORT || 3000;
    app.listen(port, "localhost", () => console.log("API en http://localhost:" + port));
}

module.exports = app;
