function Brokerage() {
  return (
    <div className="container">
      <div className="row">
        <h3 className="fs-4">Charges explained</h3>
      </div>
      <div className="row">
        <div className="col-6 p-5">
          <b>
            <li>Securities/Commodities transaction tax</li>
          </b>
          <p>
            Tax by the government when transacting on the exchanges. Charged as
            above on both buy and sell sides when trading equity delivery.
            Charged only on selling side when trading intraday or on F&O. <br />
            <br />
            When trading at StockHub, STT/CTT can be a lot more than the
            brokerage we charge. Important to keep a tab.
          </p>
          <b>
            <li>Transaction/Turnover Charges</li>
          </b>
          <p>
            Charged by exchanges (NSE, BSE, MCX) on the value of your
            transactions. <br />
            <br />
            BSE has revised transaction charges in XC, XD, XT, Z and ZP groups
            to ₹10,000 per crore w.e.f 01.01.2016. (XC and XD groups have been
            merged into a new group X w.e.f 01.12.2017) <br /> <br />
            BSE has revised transaction charges in SS and ST groups to ₹1,00,000
            per crore of gross turnover. <br /> <br />
          </p>
          <b>
            <li>Call & trade</li>
          </b>
          <p>
            Additional charges of ₹50 per order for orders placed through a
            dealer at StockHub including auto square off orders.
          </p>
          <b>
            <li>Stamp charges</li>
          </b>
          <p>
            Stamp charges by the Government of India as per the Indian Stamp Act
            of 1899 for transacting in instruments on the stock exchanges and
            depositories.
          </p>
        </div>
        <div className="col-6 p-5">
          <b>
            <li>GST</li>
          </b>
          <p>
            Tax levied by the government on the services rendered. 18% of (
            brokerage + SEBI charges + transaction charges)
          </p>
          <b>
            <li>SEBI Charges</li>
          </b>
          <p>
            Charged at ₹10 per crore + GST by Securities and Exchange Board of
            India for regulating the markets.
          </p>
          <b>
            <li>DP (Depository participant) charges</li>
          </b>
          <p>
            ₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 StockHub fee + ₹2.34 GST) is
            charged on the trading account ledger when stocks are sold,
            irrespective of quantity. <br /> <br />
            Female demat account holders (as first holder) will enjoy a discount
            of ₹0.25 per transaction on the CDSL fee.
          </p>
          <b>
            <li>Pledging charges</li>
          </b>
          <p>₹30 + GST per pledge request per ISIN.</p>
          <b>
            <li>AMC (Account maintenance charges)</li>
          </b>
          <p>
            Free for the first year on all new resident individual accounts.{" "}
            <br />
            For BSDA demat account: Zero charges if the holding value is less
            than ₹4,00,000. <br />
            For non-BSDA demat accounts: ₹300/year + 18% GST charged quarterly
            (90 days).
          </p>
          <b>
            <li>Off-market transfer charges</li>
          </b>
          <p>₹25 per transaction.</p>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
