import React from "react";
import { Avatar } from "@mui/material";
import Stack from "@mui/material/Stack";

function MUIAvatar() {
  return (
    <Stack spacing={2}>
      <Avatar
        src="https://randomuser.me/api/portraits/men/32.jpg"
        sx={{ width: 50, height: 50 }}
      />
      <Avatar>E</Avatar>
      <Avatar sx={{ bgcolor: "primary.main", color: "white" }}>H</Avatar>
    </Stack>
  );
}

export default MUIAvatar;
