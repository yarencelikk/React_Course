import React from "react";
import Button from "@mui/material/Button";
import DialogTitle from "@mui/material/DialogTitle";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import { DialogActions } from "@mui/material";

function MUIDialog() {
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const type = {
    YES: "YES",
    NO: "NO",
  };

  const result = (type) => {
    console.log("Kullanıcı sonucu :", type);
  };
  return (
    <div>
      <Button onClick={() => setDialogOpen(true)}>Dialog</Button>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>Soru</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Eğitim videolarını seviyor musunuz?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => result(type.YES)}>Evet</Button>
          <Button onClick={() => result(type.NO)}>Hayır</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

export default MUIDialog;
