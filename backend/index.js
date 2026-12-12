require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { UserModel } = require("./model/UserModel");
const { FundTransactionModel } = require("./model/FundTransactionModel");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;
const JWT_SECRET = process.env.JWT_SECRET || "tradepulse_super_secret_key_2026";

const app = express();

app.use(cors());
app.use(bodyParser.json());

// JWT Authentication Middleware
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized: No token provided" });
  }
  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { id, name, email }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized: Invalid token" });
  }
};

// --- AUTH ROUTES ---
app.post("/auth/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const existingUser = await UserModel.findOne({
      email: email.toLowerCase(),
    });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Email already registered. Please log in." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new UserModel({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      balance: 0,
    });
    await newUser.save();

    const token = jwt.sign(
      { id: newUser._id.toString(), name: newUser.name, email: newUser.email },
      JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.status(201).json({
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        balance: newUser.balance,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Signup failed", error: err.message });
  }
});

app.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password." });
    }

    const token = jwt.sign(
      { id: user._id.toString(), name: user.name, email: user.email },
      JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        balance: user.balance,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message });
  }
});

// --- FUNDS, BANK ACCOUNTS & MARGIN ROUTES ---
app.get("/funds", authMiddleware, async (req, res) => {
  try {
    const user = await UserModel.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const holdings = await HoldingsModel.find({ userId: req.user.id });
    const usedMargin = holdings.reduce(
      (sum, h) => sum + Number(h.avg || 0) * Number(h.qty || 0),
      0,
    );

    const transactions = await FundTransactionModel.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    const totalPayin = transactions
      .filter((t) => t.type === "Deposit")
      .reduce((sum, t) => sum + Number(t.amount || 0), 0);

    const availableCash = Number(user.balance || 0);

    res.json({
      availableMargin: availableCash,
      availableCash: availableCash,
      usedMargin: usedMargin,
      openingBalance: availableCash + usedMargin,
      payin: totalPayin,
      transactions,
      bankAccounts: user.bankAccounts || [],
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to load funds data", error: err.message });
  }
});

app.post("/funds/add", authMiddleware, async (req, res) => {
  try {
    const amount = Number(req.body.amount);
    const method = req.body.method || "UPI";

    if (!amount || amount <= 0) {
      return res
        .status(400)
        .json({ message: "Please enter a valid deposit amount." });
    }

    const user = await UserModel.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.balance = Number(user.balance || 0) + amount;
    await user.save();

    const txnId = "TXN-" + Math.floor(100000 + Math.random() * 900000);
    const txn = new FundTransactionModel({
      userId: req.user.id,
      type: "Deposit",
      method,
      transactionId: txnId,
      amount,
      status: "Success",
    });
    await txn.save();

    res.status(201).json({
      message: `₹${amount.toLocaleString("en-IN")} added successfully`,
      balance: user.balance,
      transaction: txn,
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to add funds", error: err.message });
  }
});

app.post("/funds/withdraw", authMiddleware, async (req, res) => {
  try {
    const amount = Number(req.body.amount);
    const bankAccount =
      req.body.bankAccount || "State Bank of India (•••• 4321)";

    if (!amount || amount <= 0) {
      return res
        .status(400)
        .json({ message: "Please enter a valid withdrawal amount." });
    }

    const user = await UserModel.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const currentBalance = Number(user.balance || 0);
    if (amount > currentBalance) {
      return res.status(400).json({
        message: `Insufficient withdrawable balance (₹${currentBalance.toFixed(
          2,
        )} available).`,
      });
    }

    user.balance = currentBalance - amount;
    await user.save();

    const txnId = "TXN-" + Math.floor(100000 + Math.random() * 900000);
    const txn = new FundTransactionModel({
      userId: req.user.id,
      type: "Withdrawal",
      method: `Bank Transfer (${bankAccount})`,
      transactionId: txnId,
      amount,
      status: "Completed",
    });
    await txn.save();

    res.status(201).json({
      message: `₹${amount.toLocaleString("en-IN")} withdrawal initiated`,
      balance: user.balance,
      transaction: txn,
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to withdraw funds", error: err.message });
  }
});

app.post("/funds/bank-account", authMiddleware, async (req, res) => {
  try {
    const { bankName, accountNumber, ifsc } = req.body;
    if (!bankName || !accountNumber || !ifsc) {
      return res
        .status(400)
        .json({ message: "Bank name, account number, and IFSC are required." });
    }

    const user = await UserModel.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const masked =
      accountNumber.length > 4
        ? "•••• " + accountNumber.slice(-4)
        : accountNumber;

    user.bankAccounts = user.bankAccounts || [];
    user.bankAccounts.push({
      bankName: bankName.trim(),
      accountNumber: masked,
      ifsc: ifsc.trim().toUpperCase(),
    });
    await user.save();

    res.status(201).json({
      message: `${bankName} (${masked}) linked successfully`,
      bankAccounts: user.bankAccounts,
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to link bank account", error: err.message });
  }
});

// --- USER-SCOPED PORTFOLIO, POSITIONS & ORDER ROUTES ---
app.get("/allHoldings", authMiddleware, async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({ userId: req.user.id });
    let priceMap = {};
    try {
      const symbolsParam = allHoldings
        .map((h) => h.name.toUpperCase())
        .join(",");
      const query = symbolsParam
        ? `?symbols=${encodeURIComponent(symbolsParam)}`
        : "";
      const quoteRes = await fetch(`http://127.0.0.1:8000/quotes${query}`);
      const quoteData = await quoteRes.json();
      (quoteData.quotes || []).forEach((q) => {
        priceMap[q.name.toUpperCase()] = q.price;
      });
    } catch (quoteErr) {}

    const liveHoldings = allHoldings.map((h) => ({
      ...h.toObject(),
      price: priceMap[h.name.toUpperCase()] || h.price,
    }));

    res.json(liveHoldings);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch holdings", error: err.message });
  }
});

app.get("/allPositions", authMiddleware, async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({ userId: req.user.id });
    let priceMap = {};
    try {
      const symbolsParam = allPositions
        .map((p) => p.name.toUpperCase())
        .join(",");
      const query = symbolsParam
        ? `?symbols=${encodeURIComponent(symbolsParam)}`
        : "";
      const quoteRes = await fetch(`http://127.0.0.1:8000/quotes${query}`);
      const quoteData = await quoteRes.json();
      (quoteData.quotes || []).forEach((q) => {
        priceMap[q.name.toUpperCase()] = q.price;
      });
    } catch (quoteErr) {}

    const livePositions = allPositions.map((p) => ({
      ...p.toObject(),
      price: priceMap[p.name.toUpperCase()] || p.price,
    }));

    res.json(livePositions);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch positions", error: err.message });
  }
});

app.get("/allOrders", authMiddleware, async (req, res) => {
  try {
    const allOrders = await OrdersModel.find({ userId: req.user.id });
    res.json(allOrders);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch orders", error: err.message });
  }
});

app.post("/newOrder", authMiddleware, async (req, res) => {
  try {
    const { name, mode } = req.body;
    const qty = Number(req.body.qty);
    const price = Number(req.body.price);
    const userId = req.user.id;

    if (!qty || qty <= 0) {
      return res
        .status(400)
        .json({ message: "Quantity must be greater than 0" });
    }

    const user = await UserModel.findById(userId);
    if (!user) {
      return res.status(401).json({
        message: "User session expired. Please sign up or log in again.",
      });
    }

    const orderTotal = qty * price;

    if (mode === "BUY") {
      if (Number(user.balance || 0) < orderTotal) {
        return res.status(400).json({
          message: `Insufficient funds. Required ₹${orderTotal.toFixed(
            2,
          )}, available ₹${Number(user.balance || 0).toFixed(2)}.`,
        });
      }

      user.balance = Number(
        (Number(user.balance || 0) - orderTotal).toFixed(2),
      );
      await user.save();

      const newOrder = new OrdersModel({
        userId,
        name,
        qty,
        price,
        mode: "BUY",
      });
      await newOrder.save();

      const newHolding = new HoldingsModel({
        userId,
        name,
        qty,
        avg: price,
        price: price,
        net: "+0.00%",
        day: "+0.00%",
      });
      await newHolding.save();

      const existingPos = await PositionsModel.findOne({ userId, name });
      if (existingPos) {
        const totalQty = existingPos.qty + qty;
        existingPos.avg =
          (existingPos.avg * existingPos.qty + price * qty) / totalQty;
        existingPos.qty = totalQty;
        existingPos.price = price;
        await existingPos.save();
      } else {
        const newPosition = new PositionsModel({
          userId,
          product: "CNC",
          name,
          qty,
          avg: price,
          price,
          net: "+0.00%",
          day: "+0.00%",
          isLoss: false,
        });
        await newPosition.save();
      }

      return res
        .status(201)
        .json({ message: "Buy order placed & funds updated" });
    }

    if (mode === "SELL") {
      const stockHoldings = await HoldingsModel.find({ userId, name });
      const totalAvailableQty = stockHoldings.reduce(
        (sum, item) => sum + item.qty,
        0,
      );

      if (totalAvailableQty < qty) {
        return res.status(400).json({
          message: `Insufficient quantity. You only own ${totalAvailableQty} shares of ${name}.`,
        });
      }

      user.balance = Number(
        (Number(user.balance || 0) + orderTotal).toFixed(2),
      );
      await user.save();

      const newOrder = new OrdersModel({
        userId,
        name,
        qty,
        price,
        mode: "SELL",
      });
      await newOrder.save();

      let remainingToSell = qty;
      for (const lot of stockHoldings) {
        if (remainingToSell <= 0) break;

        if (lot.qty <= remainingToSell) {
          remainingToSell -= lot.qty;
          await HoldingsModel.findByIdAndDelete(lot._id);
        } else {
          lot.qty -= remainingToSell;
          await lot.save();
          remainingToSell = 0;
        }
      }

      const existingPos = await PositionsModel.findOne({ userId, name });
      if (existingPos) {
        if (existingPos.qty <= qty) {
          await PositionsModel.findByIdAndDelete(existingPos._id);
        } else {
          existingPos.qty -= qty;
          await existingPos.save();
        }
      }

      return res
        .status(200)
        .json({ message: "Sell order executed & funds credited" });
    }

    res.status(400).json({ message: "Invalid order mode" });
  } catch (err) {
    res.status(500).json({ message: "Order failed", error: err.message });
  }
});

// --- LIVE MARKET, STOCK SEARCH & AI ROUTES ---
app.get("/liveQuotes", async (req, res) => {
  try {
    const query = req.query.symbols
      ? `?symbols=${encodeURIComponent(req.query.symbols)}`
      : "";
    const response = await fetch(`http://127.0.0.1:8000/quotes${query}`);
    const data = await response.json();
    res.json(data.quotes || []);
  } catch (err) {
    res
      .status(502)
      .json({ message: "Live market feed unavailable", error: err.message });
  }
});

app.get("/searchStocks/:query", async (req, res) => {
  try {
    const response = await fetch(
      `http://127.0.0.1:8000/search/${encodeURIComponent(req.params.query)}`,
    );
    const data = await response.json();
    res.json(data.results || []);
  } catch (err) {
    res
      .status(502)
      .json({ message: "Stock search unavailable", error: err.message });
  }
});

app.get("/ai/predict/:symbol", async (req, res) => {
  try {
    const response = await fetch(
      `http://127.0.0.1:8000/predict/${req.params.symbol}`,
    );
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(502).json({
      message: "AI Prediction Service unavailable",
      error: err.message,
    });
  }
});

app.get("/ai/portfolio-health", authMiddleware, async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({ userId: req.user.id });
    const symbolsParam = allHoldings.map((h) => h.name.toUpperCase()).join(",");
    const query = symbolsParam
      ? `?symbols=${encodeURIComponent(symbolsParam)}`
      : "";
    const quoteRes = await fetch(`http://127.0.0.1:8000/quotes${query}`);
    const quoteData = await quoteRes.json();
    const priceMap = {};
    (quoteData.quotes || []).forEach((q) => {
      if (q && q.name) {
        priceMap[q.name.toUpperCase()] = Number(q.price) || 0;
      }
    });

    const enrichedHoldings = allHoldings
      .filter((h) => h && h.name)
      .map((h) => ({
        name: String(h.name),
        qty: Number(h.qty) || 0,
        avg: Number(h.avg) || 0,
        price: priceMap[String(h.name).toUpperCase()] || Number(h.price) || 0,
      }));

    const response = await fetch("http://127.0.0.1:8000/analyze-portfolio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        holdings: enrichedHoldings,
        selected_symbol: req.query.symbol || "",
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        message: "FastAPI validation/server error",
        detail: data,
      });
    }
    res.json(data);
  } catch (err) {
    res.status(502).json({
      message: "AI Portfolio Service unavailable",
      error: err.message,
    });
  }
});

app.listen(PORT, () => {
  console.log("App started!");
  mongoose.connect(uri);
  console.log("DB started!");
});
