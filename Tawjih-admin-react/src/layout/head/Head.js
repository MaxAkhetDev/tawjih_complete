import React from "react";
import { Helmet } from "react-helmet";

const Head = ({ ...props }) => {
  return (
    <Helmet>
      <title>{props.title ? props.title + " | " : null} Tawjih Ba3d LBac</title>
    </Helmet>
  );
};
export default Head;
