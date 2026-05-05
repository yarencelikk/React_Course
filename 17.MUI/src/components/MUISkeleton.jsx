import React, { useState, useEffect } from "react";
import Skeleton from "@mui/material/Skeleton";
import Honda from "../images/indir.jpg";

function MUISkeleton() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 5000);
  });
  return (
    <div>
      {loading ? (
        <Skeleton variant="rounded" width={250} height={150} animation="wave" />
      ) : (
        <img src={Honda} width={250} height={150} />
      )}
    </div>
  );
}

export default MUISkeleton;
