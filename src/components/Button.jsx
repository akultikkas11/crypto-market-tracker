import React from 'react'
import Button from '@mui/material/Button'

const CustomButton = ({ children, onClick, selected }) => {
  return (
    <Button
      onClick={onClick}
      variant="outlined"
      sx={{

        px: 2,
        py: 1,
        borderColor: '#facc15', // yellow-400
        color: selected ? '#000' : '#fff',
        fontWeight: selected ? "bold" : "",
        backgroundColor: selected ? '#facc15' : 'transparent',
        textTransform: 'none',
        transition: 'all 0.3s ease',
        '&:hover': {
          backgroundColor: '#facc15',
          color: '#000',
          borderColor: '#facc15',
        },
      }}
    >
      {children}
    </Button>
  )
}

export default CustomButton
