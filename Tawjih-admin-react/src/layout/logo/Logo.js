import React from "react";
import LogoLight2x from "../../images/logo.png";
import LogoDark2x from "../../images/logo.png";
import { Link } from "react-router-dom";

const Logo = ({to}) => {
  return (
    <Link
      to={to ? to : `${process.env.PUBLIC_URL}/`}
      className="logo-link"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "64px",
        width: "auto",
        padding: "0 16px"
      }}
    >
      <img
        className="logo logo-img"
        src={require("../../images/logo.png")}
        alt="logo"
        style={{
          height: "100px",
          width: "100px",
          objectFit: "contain",
          margin: "0 auto",
          display: "block"
        }}
      />
    </Link>
  );
};

export default Logo;
