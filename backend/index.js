require('dotenv').config();

const dns = require("dns");
if (process.env.NODE_ENV !== "production") {
    dns.setServers(["1.1.1.1", "8.8.8.8"]);
}



const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const cookieParser = require("cookie-parser");
const authRoute = require("./Routes/AuthRoute");
const { requireAuth } = require("./Middlewares/AuthMiddleware");


const { HoldingsModel } = require("./model/HoldingsModel")
const { PositionsModel } = require("./model/PositionsModel")
const { OrdersModel } = require("./model/OrdersModel")

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();

// Trust Render's reverse proxy so secure cookies work over HTTPS
app.set("trust proxy", 1);

const stripTrailingSlash = (url) => url.replace(/\/+$/, "");
const allowedOrigins = [
    process.env.FRONTEND_URL,
    process.env.DASHBOARD_URL,
    ...(process.env.NODE_ENV !== "production"
        ? ["http://localhost:5173", "http://localhost:5174"]
        : []),
]
    .filter(Boolean)
    .map(stripTrailingSlash);

// Allow cookies and API requests from configured frontend and dashboard URLs
app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
}));

app.use(cookieParser());
app.use(express.json());
app.get("/health", (req, res) => {
    res.json({ ok: true });
});
app.use("/", authRoute);


// app.get("/addHoldings", async (req, res) => {
//     let tempHoldings = [
//         {
//             name: "BHARTIARTL",
//             qty: 2,
//             avg: 538.05,
//             price: 541.15,
//             net: "+0.58%",
//             day: "+2.99%",
//         },
//         {
//             name: "HDFCBANK",
//             qty: 2,
//             avg: 1383.4,
//             price: 1522.35,
//             net: "+10.04%",
//             day: "+0.11%",
//         },
//         {
//             name: "HINDUNILVR",
//             qty: 1,
//             avg: 2335.85,
//             price: 2417.4,
//             net: "+3.49%",
//             day: "+0.21%",
//         },
//         {
//             name: "INFY",
//             qty: 1,
//             avg: 1350.5,
//             price: 1555.45,
//             net: "+15.18%",
//             day: "-1.60%",
//             isLoss: true,
//         },
//         {
//             name: "ITC",
//             qty: 5,
//             avg: 202.0,
//             price: 207.9,
//             net: "+2.92%",
//             day: "+0.80%",
//         },
//         {
//             name: "KPITTECH",
//             qty: 5,
//             avg: 250.3,
//             price: 266.45,
//             net: "+6.45%",
//             day: "+3.54%",
//         },
//         {
//             name: "M&M",
//             qty: 2,
//             avg: 809.9,
//             price: 779.8,
//             net: "-3.72%",
//             day: "-0.01%",
//             isLoss: true,
//         },
//         {
//             name: "RELIANCE",
//             qty: 1,
//             avg: 2193.7,
//             price: 2112.4,
//             net: "-3.71%",
//             day: "+1.44%",
//         },
//         {
//             name: "SBIN",
//             qty: 4,
//             avg: 324.35,
//             price: 430.2,
//             net: "+32.63%",
//             day: "-0.34%",
//             isLoss: true,
//         },
//         {
//             name: "SGBMAY29",
//             qty: 2,
//             avg: 4727.0,
//             price: 4719.0,
//             net: "-0.17%",
//             day: "+0.15%",
//         },
//         {
//             name: "TATAPOWER",
//             qty: 5,
//             avg: 104.2,
//             price: 124.15,
//             net: "+19.15%",
//             day: "-0.24%",
//             isLoss: true,
//         },
//         {
//             name: "TCS",
//             qty: 1,
//             avg: 3041.7,
//             price: 3194.8,
//             net: "+5.03%",
//             day: "-0.25%",
//             isLoss: true,
//         },
//         {
//             name: "WIPRO",
//             qty: 4,
//             avg: 489.3,
//             price: 577.75,
//             net: "+18.08%",
//             day: "+0.32%",
//         },
//     ];

//     tempHoldings.forEach((item) => {
//         let newHolding = new HoldingsModel({
//             name: item.name,
//             qty: item.qty,
//             avg: item.avg,
//             price: item.price,
//             net: item.net,
//             day: item.day,
//         });

//         newHolding.save();
//     });

//     res.send("Done")
// })




// app.get("/addPositions", async (req, res) => {
//     let tempPositions = [
//         {
//             product: "CNC",
//             name: "EVEREADY",
//             qty: 2,
//             avg: 316.27,
//             price: 312.35,
//             net: "+0.58%",
//             day: "-1.24%",
//             isLoss: true,
//         },
//         {
//             product: "CNC",
//             name: "JUBLFOOD",
//             qty: 1,
//             avg: 3124.75,
//             price: 3082.65,
//             net: "+10.04%",
//             day: "-1.35%",
//             isLoss: true,
//         },
//     ];

//     tempPositions.forEach((item) => {
//         let newPositions = new PositionsModel({
//             product: item.product,
//             name: item.name,
//             qty: item.qty,
//             avg: item.avg,
//             price: item.price,
//             net: item.net,
//             day: item.day,
//             isLoss: item.isLoss,
//         })

//         newPositions.save();
//     });

//     res.send("Done!");
// })


app.get("/allHoldings", requireAuth, async (req, res) => {
    let allHoldings = await HoldingsModel.find({})
    res.json(allHoldings)
})


app.get("/allPositions", requireAuth, async (req, res) => {
    let allPositions = await PositionsModel.find({})
    res.json(allPositions)
})

// Fetch all saved orders, sorted newest-first using MongoDB's _id timestamp
app.get("/allOrders", requireAuth, async (req, res) => {
    try {
        let allOrders = await OrdersModel.find({}).sort({ _id: -1 });
        res.json(allOrders);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch orders" });
    }
})

// Place a BUY or SELL order and keep Holdings synced in MongoDB
app.post("/newOrder", requireAuth, async (req, res) => {
    try {
        const { name, qty, price, mode } = req.body;
        const orderMode = (mode || "BUY").toUpperCase();
        const parsedQty = Number(qty);
        const parsedPrice = Number(price);

        if (!["BUY", "SELL"].includes(orderMode)) {
            return res.status(400).json({ error: "Invalid order mode" });
        }

        if (!name || !Number.isFinite(parsedQty) || parsedQty <= 0 || !Number.isFinite(parsedPrice) || parsedPrice < 0) {
            return res.status(400).json({ error: "Invalid order data" });
        }

        const existingHolding = await HoldingsModel.findOne({ name });

        if (orderMode === "SELL") {
            // Block selling more shares than the user currently owns
            if (!existingHolding || existingHolding.qty < parsedQty) {
                const available = existingHolding ? existingHolding.qty : 0;
                return res.status(400).json({
                    error: `Insufficient holdings for ${name}. Available: ${available}`,
                });
            }

            // Remove holding if all shares are sold; otherwise subtract sold qty
            if (existingHolding.qty === parsedQty) {
                await HoldingsModel.deleteOne({ _id: existingHolding._id });
            } else {
                existingHolding.qty -= parsedQty;
                await existingHolding.save();
            }
        } else {
            if (existingHolding) {
                // Merge into existing holding using weighted average cost
                const totalQty = existingHolding.qty + parsedQty;
                const newAvg =
                    (existingHolding.qty * existingHolding.avg + parsedQty * parsedPrice) /
                    totalQty;
                const ltp = existingHolding.price || parsedPrice;
                const netPct = newAvg > 0 ? ((ltp - newAvg) / newAvg) * 100 : 0;

                existingHolding.qty = totalQty;
                existingHolding.avg = Number(newAvg.toFixed(2));
                existingHolding.net = `${netPct >= 0 ? "+" : ""}${netPct.toFixed(2)}%`;
                await existingHolding.save();
            } else {
                // Create a new holding when buying a stock not yet in portfolio
                const newHolding = new HoldingsModel({
                    name,
                    qty: parsedQty,
                    avg: parsedPrice,
                    price: parsedPrice,
                    net: "+0.00%",
                    day: "+0.00%",
                });
                await newHolding.save();
            }
        }

        // Record the transaction in order history and await DB write before responding
        let newOrder = new OrdersModel({
            name,
            qty: parsedQty,
            price: parsedPrice,
            mode: orderMode,
        });

        const savedOrder = await newOrder.save();
        res.status(201).json(savedOrder);
    } catch (error) {
        res.status(500).json({ error: "Failed to save order" });
    }
})

// Start DB connection and Express server after all middleware and routes are registered
async function startServer() {
    try {
        await mongoose.connect(uri);
        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`App Started on port ${PORT}`);
        });
    } catch (error) {
        console.error("Connection Error:", error.message);
    }
}

startServer();





