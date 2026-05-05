import React from 'react'
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

function MUIAutoComplete() {
    const top100Films = [
        { label: 'The Shawshank Redemption', year: 1994 },
        { label: 'The Godfather', year: 1972 },
    ];

  return (
    <div>
        <Autocomplete 
          sx={{ width:'350px'}} 
          options={top100Films}
          renderInput={(params) => <TextField {...params} label="Filmler" />}
        />
    </div>
  )
}

export default MUIAutoComplete