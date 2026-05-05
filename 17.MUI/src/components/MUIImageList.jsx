import React from "react";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";

function MUIImageList() {
  return (
    <ImageList>
      <ImageListItem>
        <img src="image1.jpg" alt="Image 1" />
      </ImageListItem>
      <ImageListItem>
        <img src="image2.jpg" alt="Image 2" />
      </ImageListItem>
    </ImageList>
  );
}

export default MUIImageList;
