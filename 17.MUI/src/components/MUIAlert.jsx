import React from "react";
import Alert from "@mui/material/Alert";

function MUIAlert() {
  return (
    <div>
      <Alert severity="error">This is an error alert</Alert>
      <Alert severity="warning">This is a warning alert</Alert>
      <Alert severity="info">This is an info alert</Alert>
      <Alert severity="success">This is a success alert</Alert>
    </div>
  );
}

export default MUIAlert;
