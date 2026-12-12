import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductsPage() {
  return (
    <>
      <Hero />
      <LeftSection
        imageURL="Media/images/kite.png"
        productName="TradePulse Terminal"
        productDescription="Our flagship web trading workspace with real-time NSE watchlists, instant simulated Buy/Sell execution, live P&L tracking, and interactive portfolio charts."
        tryDemo="/signup"
        learnMore="/signup"
        googlePlay=""
        appStore=""
      />
      <RightSection
        imageURL="Media/images/console.png"
        productName="AI Intelligence Hub"
        productDescription="Powered by our Python FastAPI and scikit-learn microservice. Forecast next-session price ranges, inspect RSI-14 and SMA signals, and detect single-stock concentration risks automatically."
        learnMore="/signup"
      />
      <LeftSection
        imageURL="Media/images/coin.png"
        productName="Portfolio & FIFO Ledger"
        productDescription="Track every simulated delivery holding and historical order lot with automatic First-In, First-Out (FIFO) sell validation and live market valuation."
        tryDemo="/signup"
        learnMore="/signup"
        googlePlay=""
        appStore=""
      />
      <RightSection
        imageURL="Media/images/kiteconnect.png"
        productName="Live Market Search Engine"
        productDescription="Search any NSE/BSE listed company on demand, stream real-time price movements, and customize your personal watchlist in seconds."
        learnMore="/signup"
      />
      <Universe />
    </>
  );
}

export default ProductsPage;
