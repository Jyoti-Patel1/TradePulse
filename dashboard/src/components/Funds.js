import React, { useState, useEffect, useContext, useCallback } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";

const Funds = () => {
  const { refreshTrigger, triggerRefresh } = useContext(GeneralContext);

  const [fundsData, setFundsData] = useState({
    availableMargin: 0,
    availableCash: 0,
    usedMargin: 0,
    openingBalance: 0,
    payin: 0,
    transactions: [],
    bankAccounts: [],
  });

  const [addAmount, setAddAmount] = useState("5000");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [payoutBank, setPayoutBank] = useState("");

  const [showAddBank, setShowAddBank] = useState(false);
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [ifsc, setIfsc] = useState("");

  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const getAuthConfig = () => {
    const token = localStorage.getItem("tp_token");
    return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
  };

  const fetchFunds = useCallback(async () => {
    try {
      const res = await axios.get(
        "http://localhost:3002/funds",
        getAuthConfig(),
      );
      setFundsData({
        availableMargin: Number(res.data.availableMargin ?? 0),
        availableCash: Number(res.data.availableCash ?? 0),
        usedMargin: Number(res.data.usedMargin ?? 0),
        openingBalance: Number(res.data.openingBalance ?? 0),
        payin: Number(res.data.payin ?? 0),
        transactions: res.data.transactions || [],
        bankAccounts: res.data.bankAccounts || [],
      });
      const banks = res.data.bankAccounts || [];
      if (banks.length > 0) {
        setPayoutBank(
          (prev) => prev || `${banks[0].bankName} (${banks[0].accountNumber})`,
        );
      }
    } catch (err) {
      console.error("Failed to fetch funds:", err);
      setStatusMsg({
        type: "error",
        text:
          err.response?.data?.message ||
          "Could not load funds from backend (check login token & port 3002).",
      });
    }
  }, []);

  useEffect(() => {
    fetchFunds();
  }, [fetchFunds, refreshTrigger]);

  const handleQuickAdd = (increment) => {
    const current = Number(addAmount) || 0;
    setAddAmount(String(current + increment));
  };

  const handleLinkBank = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg({ type: "", text: "" });
    try {
      const res = await axios.post(
        "http://localhost:3002/funds/bank-account",
        { bankName, accountNumber, ifsc },
        getAuthConfig(),
      );
      setStatusMsg({ type: "success", text: res.data.message });
      setBankName("");
      setAccountNumber("");
      setIfsc("");
      setShowAddBank(false);
      await fetchFunds();
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: err.response?.data?.message || "Could not link bank account.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddFunds = async (e) => {
    e.preventDefault();
    const amt = Number(addAmount);
    if (!amt || amt <= 0) {
      setStatusMsg({ type: "error", text: "Enter a valid amount to deposit." });
      return;
    }

    setLoading(true);
    setStatusMsg({ type: "", text: "" });
    try {
      const res = await axios.post(
        "http://localhost:3002/funds/add",
        { amount: amt, method: paymentMethod },
        getAuthConfig(),
      );
      setStatusMsg({ type: "success", text: res.data.message });
      setAddAmount("");
      await fetchFunds();
      if (triggerRefresh) triggerRefresh();
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: err.response?.data?.message || "Failed to add funds.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleWithdrawFunds = async (e) => {
    e.preventDefault();
    const amt = Number(withdrawAmount);
    if (!amt || amt <= 0) {
      setStatusMsg({
        type: "error",
        text: "Enter a valid amount to withdraw.",
      });
      return;
    }

    setLoading(true);
    setStatusMsg({ type: "", text: "" });
    try {
      const res = await axios.post(
        "http://localhost:3002/funds/withdraw",
        {
          amount: amt,
          bankAccount: payoutBank || "State Bank of India (•••• 4321)",
        },
        getAuthConfig(),
      );
      setStatusMsg({ type: "success", text: res.data.message });
      setWithdrawAmount("");
      await fetchFunds();
      if (triggerRefresh) triggerRefresh();
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: err.response?.data?.message || "Withdrawal failed.",
      });
    } finally {
      setLoading(false);
    }
  };

  const formatMoney = (val) =>
    Number(val || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const formatDate = (isoString) => {
    if (!isoString) return "-";
    return new Date(isoString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const primaryBank =
    fundsData.bankAccounts && fundsData.bankAccounts.length > 0
      ? `${fundsData.bankAccounts[0].bankName} (${fundsData.bankAccounts[0].accountNumber})`
      : "State Bank of India (XXXXX4321)";

  return (
    <div style={{ padding: "10px 5px 40px 5px" }}>
      <h3 className="title" style={{ marginBottom: "18px" }}>
        Equity
      </h3>

      {statusMsg.text && (
        <div
          style={{
            padding: "10px 14px",
            marginBottom: "16px",
            borderRadius: "6px",
            fontSize: "13px",
            fontWeight: "600",
            backgroundColor:
              statusMsg.type === "success" ? "#ecfdf5" : "#fef2f2",
            color: statusMsg.type === "success" ? "#065f46" : "#991b1b",
            border: `1px solid ${
              statusMsg.type === "success" ? "#a7f3d0" : "#fecaca"
            }`,
          }}
        >
          {statusMsg.text}
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "320px 1fr",
          gap: "22px",
          alignItems: "start",
        }}
      >
        {/* LEFT: Live Equity Margin Ledger */}
        <div
          style={{
            border: "1px solid #e2e8f0",
            borderRadius: "8px",
            padding: "20px",
            backgroundColor: "#ffffff",
          }}
        >
          <div style={rowStyle}>
            <span style={labelStyle}>Available margin</span>
            <span style={{ ...valStyle, color: "#2563eb", fontSize: "16px" }}>
              ₹{formatMoney(fundsData.availableMargin)}
            </span>
          </div>
          <div style={rowStyle}>
            <span style={labelStyle}>Used margin</span>
            <span style={valStyle}>₹{formatMoney(fundsData.usedMargin)}</span>
          </div>
          <div style={rowStyle}>
            <span style={labelStyle}>Available cash</span>
            <span style={valStyle}>
              ₹{formatMoney(fundsData.availableCash)}
            </span>
          </div>

          <hr style={hrStyle} />

          <div style={rowStyle}>
            <span style={labelStyle}>Opening Balance</span>
            <span style={valStyle}>
              ₹{formatMoney(fundsData.openingBalance)}
            </span>
          </div>
          <div style={rowStyle}>
            <span style={labelStyle}>Payin</span>
            <span style={valStyle}>₹{formatMoney(fundsData.payin)}</span>
          </div>
          <div style={rowStyle}>
            <span style={labelStyle}>SPAN</span>
            <span style={valStyle}>0.00</span>
          </div>
          <div style={rowStyle}>
            <span style={labelStyle}>Delivery margin</span>
            <span style={valStyle}>0.00</span>
          </div>
          <div style={rowStyle}>
            <span style={labelStyle}>Exposure</span>
            <span style={valStyle}>0.00</span>
          </div>
          <div style={rowStyle}>
            <span style={labelStyle}>Options premium</span>
            <span style={valStyle}>0.00</span>
          </div>

          <hr style={hrStyle} />

          <div style={rowStyle}>
            <span style={labelStyle}>Collateral (Liquid funds)</span>
            <span style={valStyle}>0.00</span>
          </div>
          <div style={rowStyle}>
            <span style={labelStyle}>Collateral (Equity)</span>
            <span style={valStyle}>0.00</span>
          </div>
          <div style={rowStyle}>
            <span style={labelStyle}>Total Collateral</span>
            <span style={valStyle}>0.00</span>
          </div>
        </div>

        {/* RIGHT: Add Funds, Link Bank Account & Withdraw Funds */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <form
            onSubmit={handleAddFunds}
            style={{
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              padding: "22px",
              backgroundColor: "#ffffff",
            }}
          >
            <h4
              style={{
                margin: "0 0 14px 0",
                fontSize: "16px",
                fontWeight: "700",
                color: "#0f172a",
              }}
            >
              Add Funds
            </h4>

            <label
              style={{
                display: "block",
                fontSize: "12px",
                fontWeight: "600",
                color: "#475569",
                marginBottom: "6px",
              }}
            >
              Enter Amount (₹)
            </label>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                alignItems: "center",
                marginBottom: "16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  border: "1px solid #cbd5e1",
                  borderRadius: "6px",
                  overflow: "hidden",
                  flex: "1 1 200px",
                }}
              >
                <span
                  style={{
                    padding: "8px 12px",
                    backgroundColor: "#f8fafc",
                    borderRight: "1px solid #cbd5e1",
                    color: "#64748b",
                    fontWeight: "600",
                  }}
                >
                  ₹
                </span>
                <input
                  type="number"
                  min="1"
                  step="any"
                  placeholder="5000"
                  value={addAmount}
                  onChange={(e) => setAddAmount(e.target.value)}
                  style={{
                    border: "none",
                    outline: "none",
                    padding: "8px 12px",
                    width: "100%",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                />
              </div>

              {[1000, 5000, 10000, 25000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => handleQuickAdd(amt)}
                  style={{
                    padding: "7px 12px",
                    borderRadius: "6px",
                    border: "1px solid #cbd5e1",
                    backgroundColor: "#ffffff",
                    fontSize: "12px",
                    fontWeight: "600",
                    color: "#1e293b",
                    cursor: "pointer",
                  }}
                >
                  +₹{amt.toLocaleString("en-IN")}
                </button>
              ))}
            </div>

            <label
              style={{
                display: "block",
                fontSize: "12px",
                fontWeight: "600",
                color: "#475569",
                marginBottom: "8px",
              }}
            >
              Payment Method
            </label>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: "18px",
              }}
            >
              {[
                { id: "UPI", label: "UPI (GPay, PhonePe, etc.)" },
                { id: "Net Banking", label: "Net Banking" },
                { id: "Bank Transfer", label: "Bank Transfer (NEFT/IMPS)" },
              ].map((m) => (
                <label
                  key={m.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 14px",
                    borderRadius: "6px",
                    border:
                      paymentMethod === m.id
                        ? "1.5px solid #2563eb"
                        : "1px solid #cbd5e1",
                    backgroundColor:
                      paymentMethod === m.id ? "#eff6ff" : "#ffffff",
                    fontSize: "13px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === m.id}
                    onChange={() => setPaymentMethod(m.id)}
                  />
                  {m.label}
                </label>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              <div style={{ fontSize: "12px", color: "#475569" }}>
                <div style={{ fontWeight: "700", color: "#1e293b" }}>
                  Linked Bank account{" "}
                  <button
                    type="button"
                    onClick={() => setShowAddBank(!showAddBank)}
                    style={{
                      marginLeft: "8px",
                      background: "none",
                      border: "none",
                      color: "#2563eb",
                      fontWeight: "700",
                      fontSize: "12px",
                      cursor: "pointer",
                      textDecoration: "underline",
                    }}
                  >
                    {showAddBank ? "Cancel" : "+ Add Bank Account"}
                  </button>
                </div>
                <div>{primaryBank}</div>
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  backgroundColor: "#2563eb",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "6px",
                  padding: "10px 22px",
                  fontSize: "13px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                {loading ? "Processing..." : "Add Funds"}
              </button>
            </div>
          </form>

          {/* INLINE ADD BANK ACCOUNT FORM */}
          {showAddBank && (
            <form
              onSubmit={handleLinkBank}
              style={{
                border: "1.5px solid #93c5fd",
                borderRadius: "8px",
                padding: "18px",
                backgroundColor: "#eff6ff",
              }}
            >
              <h5
                style={{
                  margin: "0 0 12px 0",
                  fontSize: "14px",
                  fontWeight: "700",
                  color: "#1e3a8a",
                }}
              >
                Link a New Bank Account
              </h5>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr auto",
                  gap: "10px",
                  alignItems: "center",
                }}
              >
                <input
                  type="text"
                  placeholder="Bank Name (e.g., ICICI Bank)"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  required
                  style={bankInputStyle}
                />
                <input
                  type="text"
                  placeholder="Account Number"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  required
                  style={bankInputStyle}
                />
                <input
                  type="text"
                  placeholder="IFSC Code (e.g., ICIC0001234)"
                  value={ifsc}
                  onChange={(e) => setIfsc(e.target.value)}
                  required
                  style={bankInputStyle}
                />
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    backgroundColor: "#1d4ed8",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "6px",
                    padding: "9px 16px",
                    fontSize: "12px",
                    fontWeight: "700",
                    cursor: "pointer",
                  }}
                >
                  Save Bank
                </button>
              </div>
            </form>
          )}

          {/* WITHDRAW FUNDS CARD */}
          <form
            onSubmit={handleWithdrawFunds}
            style={{
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              padding: "22px",
              backgroundColor: "#ffffff",
            }}
          >
            <h4
              style={{
                margin: "0 0 4px 0",
                fontSize: "16px",
                fontWeight: "700",
                color: "#0f172a",
              }}
            >
              Withdraw Funds
            </h4>
            <p
              style={{
                margin: "0 0 14px 0",
                fontSize: "12px",
                fontWeight: "600",
                color: "#64748b",
              }}
            >
              Withdrawable balance: ₹{formatMoney(fundsData.availableCash)}
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                alignItems: "flex-end",
              }}
            >
              <div style={{ flex: "1 1 180px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: "600",
                    color: "#475569",
                    marginBottom: "6px",
                  }}
                >
                  Enter Amount (₹)
                </label>
                <input
                  type="number"
                  min="1"
                  step="any"
                  placeholder="Enter amount"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "9px 12px",
                    borderRadius: "6px",
                    border: "1px solid #cbd5e1",
                    fontSize: "13px",
                    fontWeight: "600",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ flex: "1 1 220px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: "600",
                    color: "#475569",
                    marginBottom: "6px",
                  }}
                >
                  Payout Bank Account
                </label>
                <select
                  value={payoutBank}
                  onChange={(e) => setPayoutBank(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "9px 12px",
                    borderRadius: "6px",
                    border: "1px solid #cbd5e1",
                    fontSize: "13px",
                    fontWeight: "600",
                    backgroundColor: "#ffffff",
                  }}
                >
                  {(fundsData.bankAccounts && fundsData.bankAccounts.length > 0
                    ? fundsData.bankAccounts
                    : [
                        {
                          bankName: "State Bank of India",
                          accountNumber: "•••• 4321",
                        },
                      ]
                  ).map((b, idx) => {
                    const label = `${b.bankName} (${b.accountNumber})`;
                    return (
                      <option key={idx} value={label}>
                        {label}
                      </option>
                    );
                  })}
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  backgroundColor: "#2563eb",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "6px",
                  padding: "10px 22px",
                  fontSize: "13px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Withdraw
              </button>
            </div>

            <p
              style={{
                margin: "12px 0 0 0",
                fontSize: "11px",
                color: "#64748b",
              }}
            >
              Withdrawals requested before 5:00 PM are credited within 24 hours.
            </p>
          </form>
        </div>
      </div>

      {/* BOTTOM: Transaction History Table */}
      <div
        style={{
          marginTop: "24px",
          border: "1px solid #e2e8f0",
          borderRadius: "8px",
          padding: "20px",
          backgroundColor: "#ffffff",
        }}
      >
        <h4
          style={{
            margin: "0 0 14px 0",
            fontSize: "16px",
            fontWeight: "700",
            color: "#0f172a",
          }}
        >
          Transaction History ({fundsData.transactions.length})
        </h4>

        {fundsData.transactions.length === 0 ? (
          <p style={{ fontSize: "13px", color: "#64748b", margin: 0 }}>
            No deposits or withdrawals yet. Add funds above to record your first
            transaction in MongoDB.
          </p>
        ) : (
          <div className="order-table">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Method</th>
                  <th>Transaction ID</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {fundsData.transactions.map((txn) => {
                  const isDeposit = txn.type === "Deposit";
                  return (
                    <tr key={txn._id}>
                      <td>{formatDate(txn.createdAt)}</td>
                      <td>{txn.type}</td>
                      <td>{txn.method}</td>
                      <td>{txn.transactionId}</td>
                      <td
                        style={{
                          color: isDeposit ? "#16a34a" : "#dc2626",
                          fontWeight: "700",
                        }}
                      >
                        {isDeposit ? "+" : "-"}₹{formatMoney(txn.amount)}
                      </td>
                      <td>
                        <span
                          style={{
                            padding: "3px 10px",
                            borderRadius: "999px",
                            fontSize: "12px",
                            fontWeight: "600",
                            backgroundColor: "#dcfce7",
                            color: "#166534",
                          }}
                        >
                          {txn.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

const rowStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "8px 0",
};

const labelStyle = {
  fontSize: "13px",
  color: "#475569",
  fontWeight: "600",
};

const valStyle = {
  fontSize: "14px",
  color: "#0f172a",
  fontWeight: "700",
};

const hrStyle = {
  border: "none",
  borderTop: "1px solid #e2e8f0",
  margin: "10px 0",
};

const bankInputStyle = {
  padding: "8px 10px",
  borderRadius: "6px",
  border: "1px solid #cbd5e1",
  fontSize: "12px",
  fontWeight: "600",
  backgroundColor: "#ffffff",
};

export default Funds;
