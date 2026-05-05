import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Stack from "@mui/material/Stack";
import { MenuItem } from "@mui/material";

function MUIAppbar() {
  const [anchorE1, setAnchorE1] = React.useState(null);
  const openMenu = (e) => {
    console.log(e.currentTarget);
  };
  const closeMenu = () => {
    setAnchorE1(null);
  };
  const openControl = anchorE1 ? true : false;
  return (
    <AppBar position="static">
      <Toolbar>
        <IconButton>
          <MenuIcon sx={{ color: "#fff" }} />
        </IconButton>
        <Typography
          sx={{ marginRight }}
          variant="h6"
          component="div"
          sx={{ flexGrow: 1 }}
        >
          MUI
        </Typography>
        <Stack direction="row" sx={{ marginLeft: "auto" }}>
          <Button sx={{ color: "#fff" }}>Anasayfa</Button>
          <Button sx={{ color: "#fff" }}>Hakkında</Button>
          <Button sx={{ color: "#fff" }} onClick={openMenu}>
            Ürünler
          </Button>
          <Button sx={{ color: "#fff" }}>İletişim</Button>
        </Stack>

        <Menu anchorE1={anchorE1} open={openControl} onClose={closeMenu}>
          <MenuItem onClick={closeMenu}>Lastik</MenuItem>
          <MenuItem onClick={closeMenu}>Bijon</MenuItem>
          <MenuItem onClick={closeMenu}>Body Kit</MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}

export default MUIAppbar;
