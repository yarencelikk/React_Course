import React from "react";
import Badge from "@mui/material/Badge";
import AttachEmailIcon from "@mui/icons-material/AttachEmail";

function MUIBadge() {
  return (
    <div style={{ marginTop: "100px", marginLeft: "100px" }}>
      <Badge badgeContent={5} color="primary">
        <AttachEmailIcon />
      </Badge>
    </div>
  );
}

export default MUIBadge;
