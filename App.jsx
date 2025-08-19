import React, { useState } from "react";

export default function App() {
  const [inputs, setInputs] = useState({
    productCost: 0,
    packagingCost: 0,
    shippingFlipkart: 0,
    shippingAmazon: 0,
    adBudget: 0,
    returnPercentage: 0,
    overheadCost: 0,
    targetProfitMargin: 20,
    sellingPrice: 0
  });

  const [commissionRates, setCommissionRates] = useState({
    flipkart: { "0-300": 0, "300-500": 4.5, "500-1000": 12, "1000-1500": 12 },
    amazon: { "0-300": 0, "300-500": 4.5, "500-1000": 12, "1000-1500": 12 }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs({ ...inputs, [name]: parseFloat(value) || 0 });
  };

  const calculate = (platform) => {
    const shipping = platform === "flipkart" ? inputs.shippingFlipkart : inputs.shippingAmazon;
    const price = inputs.sellingPrice;
    let commission = 0;
    if (price <= 300) commission = commissionRates[platform]["0-300"];
    else if (price <= 500) commission = commissionRates[platform]["300-500"];
    else if (price <= 1000) commission = commissionRates[platform]["500-1000"];
    else commission = commissionRates[platform]["1000-1500"];

    const cost =
      inputs.productCost +
      inputs.packagingCost +
      shipping +
      inputs.adBudget / 100 +
      (inputs.returnPercentage / 100) * inputs.productCost +
      inputs.overheadCost;

    const profit = price - (cost + (commission / 100) * price);
    const breakEven = (cost / (1 - commission / 100)).toFixed(2);
    const suggested =
      (cost / (1 - commission / 100) * (1 + inputs.targetProfitMargin / 100)).toFixed(2);

    return { profit: profit.toFixed(2), breakEven, suggested };
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>E-commerce Pricing Calculator</h2>
      <div style={{ display: "grid", gap: "10px", maxWidth: "400px" }}>
        {Object.keys(inputs).map((key) => (
          <div key={key}>
            <label>{key}: </label>
            <input
              type="number"
              name={key}
              value={inputs[key]}
              onChange={handleChange}
              style={{ width: "100%" }}
            />
          </div>
        ))}
      </div>

      <h3>Results</h3>
      <div style={{ display: "flex", gap: "20px" }}>
        <div>
          <h4>Flipkart</h4>
          <p>Break-even: ₹{calculate("flipkart").breakEven}</p>
          <p>Suggested Price: ₹{calculate("flipkart").suggested}</p>
          <p>Profit: ₹{calculate("flipkart").profit}</p>
        </div>
        <div>
          <h4>Amazon</h4>
          <p>Break-even: ₹{calculate("amazon").breakEven}</p>
          <p>Suggested Price: ₹{calculate("amazon").suggested}</p>
          <p>Profit: ₹{calculate("amazon").profit}</p>
        </div>
      </div>
    </div>
  );
}
