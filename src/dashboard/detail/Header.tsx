import * as React from 'react';
import { TextField } from '@mui/material';



export default function Header() {
  return (
    <div className='header'>
        <div className='header-search'>
            <TextField
                variant="outlined"
                fullWidth
                placeholder='Search...'
                size="small"
                sx={{
                '& .MuiInputBase-input::placeholder': {
                    fontSize: '12px',
                    borderRadius: '8px'
                },
                }}
            />
            <img 
                src="image/search.svg" 
                alt="search"
                className='search-avatar'
            />
        </div>
    </div>
    
  );
}