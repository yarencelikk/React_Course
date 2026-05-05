import React, { useState } from "react";
import Box from "@mui/material/Box";
import { Drawer, Button } from "@mui/material";

function MUIDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Aç</Button>
      <Drawer open={isOpen} onClose={() => setIsOpen(false)}>
        <Box sx={{ width: "300px", textAlign: "center" }}>
          <h1>BAŞLIK</h1>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
        </Box>
      </Drawer>
    </div>
  );
}

export default MUIDrawer;
