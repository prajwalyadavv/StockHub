import { Link } from "react-router-dom";

function Team() {
  return (
    <div className="container">
      <div className="row p-4 p-md-5 mt-4 border-top">
        <h1 className="text-center">People</h1>
      </div>
      <div
        className="row p-3 align-items-center text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.1em" }}
      >
        <div className="col-12 col-lg-6 p-4 p-md-5 text-center">
          <img
            src="\media\prajwal.jpeg"
            alt="Prajwal Yadav"
            className="img-fluid"
            style={{ borderRadius: "100%", width: "55%", maxWidth: "280px" }}
          />
          <h4 className="mt-4">Prajwal Yadav</h4>
          <h6>Full-Stack MERN Developer</h6>
        </div>
        <div className="col-12 col-lg-6 p-4 p-md-5">
          <p>
            Prajwal is an enthusiastic and passionate web developer focused on
            building modern, scalable applications with the MERN stack
            (MongoDB, Express.js, React, and Node.js).
          </p>
          <p>
            StockHub was created with complete dedication, effort, and hands-on
            problem-solving to deliver a functional and realistic trading
            experience—from user onboarding and cookie-based authentication to
            live order execution, portfolio tracking, and interactive charts.
          </p>
          <p>
            Every feature in this project was built as a deep learning journey
            to connect clean frontend design with reliable backend architecture.
          </p>
          <p>
            Connect on{" "}
            <Link to="/" style={{ textDecoration: "none" }}>
              Homepage
            </Link>{" "}
            /{" "}
            <a
              href="https://github.com/prajwalyadavv"
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: "none" }}
            >
              GitHub
            </a>{" "}
            /{" "}
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: "none" }}
            >
              LinkedIn
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;