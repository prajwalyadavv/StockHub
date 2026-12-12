function Hero() {
  return (
    <div className="container">
      <div className="row p-4 p-md-5 mt-4 mb-4">
        <h1 className="fs-2 text-center">
          StockHub — Full-Stack Stock Trading Platform <br />
          Built for learning modern web architecture and trading workflows.
        </h1>
      </div>
      <div
        className="row p-4 p-md-5 mt-4 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.1em" }}
      >
        <div className="col-12 col-lg-6 p-3 p-md-5">
          <p>
            StockHub is a full-stack stock trading platform inspired by the
            Zerodha ecosystem and built strictly for educational purposes. It
            demonstrates how a real-world investment platform separates its
            public landing experience, backend APIs, and interactive trading
            terminal into a cohesive end-to-end application.
          </p>
          <p>
            The frontend landing site serves as the first point of interaction,
            allowing visitors to explore platform features, pricing, and support
            before signing up or logging in. Once authenticated through cookie-based
            JWT authorization, users are seamlessly redirected into the trading
            dashboard.
          </p>
          <p>
            The dashboard—inspired by Zerodha Kite—acts as the central workspace
            for managing simulated trades. Users can browse the watchlist, place
            Buy and Sell orders with validation, inspect live order history,
            track aggregated Holdings and Positions, and visualize stock prices
            using interactive bar and doughnut charts.
          </p>
        </div>
        <div className="col-12 col-lg-6 p-3 p-md-5">
          <p>
            On the server side, a Node.js and Express.js backend handles REST
            API endpoints, CORS with credentials, and session verification. User
            passwords are securely hashed with bcryptjs, and JSON Web Tokens
            (JWT) stored in browser cookies verify user sessions between the
            landing app and the trading dashboard.
          </p>
          <p>
            MongoDB with Mongoose powers persistent data storage across
            collections for users, orders, holdings, and positions. Placing a
            Buy or Sell order dynamically updates holding quantities, weighted
            average prices, and order logs in the database so every view stays
            synchronized.
          </p>
          <p>
            <strong>Tech Stack:</strong> React (Vite), React Router, Bootstrap 5,
            Material UI, Chart.js (react-chartjs-2), Axios, React Toastify,
            Node.js, Express.js, MongoDB, Mongoose, JWT, and bcryptjs.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
