import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Honda from "../images/indir.jpg";

function MUICard() {
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia component="img" image={Honda} height="200" alt="Honda" />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Honda
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure sapiente
          cupiditate praesentium laudantium fugit aut voluptas ab! Inventore
          officiis totam aliquid, provident voluptatum accusantium iste optio!
          Error aliquam excepturi exercitationem accusantium fugit sed ducimus
          nobis modi, recusandae officia harum earum.
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Satın Al</Button>
        <Button size="small">İletişime Geç</Button>
      </CardActions>
    </Card>
  );
}

export default MUICard;
