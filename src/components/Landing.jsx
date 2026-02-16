import React, { useState } from "react";
import { Box, Typography, Paper, FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const [option, setOption] = useState("");
   const navigate = useNavigate();

  const handleChange = (event) => {
    const value = event.target.value;
    setOption(value);

    if (value === "seat") {
      navigate("/seat");
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      sx={{ backgroundColor: "#f5f5f5" }}
    >
      <Paper elevation={6} sx={{ padding: 6, width: 600, textAlign: "center" }}>
        
        {/* Main Heading */}
        <Typography variant="h3" gutterBottom>
          Government Engineering College Thrissur
        </Typography>

        {/* Sub Heading */}
        <Typography variant="h5" gutterBottom sx={{ mb: 4 }}>
          Computer Science and Engineering Department
        </Typography>

        {/* Dropdown */}
        <FormControl fullWidth>
          <InputLabel>Select Option</InputLabel>
          <Select
            value={option}
            label="Select Option"
            onChange={handleChange}
          >
            <MenuItem value="faculty">Faculty Assignment</MenuItem>
            <MenuItem value="seat">Seat Allocation</MenuItem>
            <MenuItem value="timetable">Timetable Mapping</MenuItem>
          </Select>
        </FormControl>

      </Paper>
    </Box>
  );
};

export default Landing;
