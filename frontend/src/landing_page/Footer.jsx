import "../App.css";

function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>


      <div className="container border-top mt-5">
        <div className="row mt-5">
          <div className="col">
            <img src="media/stockhublogo.svg" alt="Logo" style={{ width: "80%" }} />
            <p>© 2026, StockHub Broking Ltd. All rights reserved.</p>
          </div>
          <div className="col">
            <p>Account</p>
            <a href="" className="text-muted">Open demat account</a> <br />
            <a href="" className="text-muted">Minor demat account</a> <br />
            <a href="" className="text-muted">NRI demat account</a> <br />
            <a href="" className="text-muted">HUF demat account</a> <br />
            <a href="" className="text-muted">Commodity</a> <br />
            <a href="" className="text-muted">Dematerialisation</a> <br />
            <a href="" className="text-muted">Fund transfer</a> <br />
            <a href="" className="text-muted">MTF</a> <br />
          </div>
          <div className="col">
            <p>Support</p>
            <a href="" className="text-muted">Contact us</a> <br />
            <a href="" className="text-muted">Support portal</a> <br />
            <a href="" className="text-muted">How to file a complaint?</a> <br />
            <a href="" className="text-muted">Status of your complaints</a> <br />
            <a href="" className="text-muted">Bulletin</a> <br />
            <a href="" className="text-muted">Circular</a> <br />
            <a href="" className="text-muted">Z-Connect blog</a> <br />
            <a href="" className="text-muted">Downloads</a> <br />
          </div>
          <div className="col">
            <p>Company</p>
            <a href="" className="text-muted">About</a> <br />
            <a href="" className="text-muted">Philosophy</a> <br />
            <a href="" className="text-muted">Press & media</a> <br />
            <a href="" className="text-muted">Careers</a> <br />
            <a href="" className="text-muted">StockHub Cares (CSR)</a> <br />
            <a href="" className="text-muted">StockHub.tech</a> <br />
            <a href="" className="text-muted">Open source</a> <br />
            <a href="" className="text-muted">Referral program</a> <br />
          </div>
          <div className="col">
            <p>Quick links</p>
            <a href="" className="text-muted">Upcoming IPOs</a> <br />
            <a href="" className="text-muted">Brokerage charges</a> <br />
            <a href="" className="text-muted">Market holidays</a> <br />
            <a href="" className="text-muted">Economic calendar</a> <br />
            <a href="" className="text-muted">Calculators</a> <br />
            <a href="" className="text-muted">Markets</a> <br />
            <a href="" className="text-muted">Sectors</a> <br />
            <a href="" className="text-muted">Gift Nifty</a> <br />
          </div>
        </div>
        <div className="mt-5 text-muted" style={{ fontSize: "14px" }}>
          <p>
            StockHub Broking Limited: Member of NSE, BSE, MCX & MSEI – SEBI
            Registration no.: INZ000031633 CDSL/NSDL: Depository services through
            StockHub Broking Limited – SEBI Registration no.: IN-DP-431-2019, CIN:
            U65929KA2018PLC116815, Registered Address: #153/154, 4th Cross,
            Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase,
            Bengaluru - 560078, Karnataka, India. For any complaints pertaining to
            securities broking please write to complaints@stockhub.com, for DP
            related to dp@stockhub.com. Please ensure you carefully read the Risk
            Disclosure Document as prescribed by SEBI | ICF
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
