import React, { useState } from "react";
import { Box, Typography, Paper, FormControl, FormLabel, RadioGroup, FormControlLabel, Radio, Checkbox, TextField, Button, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Seat = () => {
  const [semesterType, setSemesterType] = useState(""); // Even or Odd
  const [selectedSections, setSelectedSections] = useState({});
  const [selectedClasses, setSelectedClasses] = useState({});
  const navigate = useNavigate();
  const evenSections = ["S2", "S4", "S6", "S8"];
  const oddSections = ["S1", "S3", "S5", "S7"];

  const classes = ["6A", "7A", "8A", "9A", "Seminar Hall"];
  const [seminarHallAllocation, setSeminarHallAllocation] = useState({});


  const handleSemesterChange = (event) => {
    setSemesterType(event.target.value);
    setSelectedSections({}); // reset section selection
    setSelectedClasses({}); // reset classes selection
  };

  const handleSectionChange = (section) => (event) => {
    setSelectedSections((prev) => ({
      ...prev,
      [section]: event.target.checked ? "" : undefined, // empty string if selected to allow number input
    }));
  };

  const handleSectionInputChange = (section) => (event) => {
    setSelectedSections((prev) => ({
      ...prev,
      [section]: event.target.value,
    }));
  };

  const handleClassChange = (className) => (event) => {
    setSelectedClasses((prev) => ({
      ...prev,
      [className]: event.target.checked,
    }));
  };

  const handleGenerate = () => {
  localStorage.setItem(
    "seatData",
    JSON.stringify({
      semesterType,
      selectedSections,
      selectedClasses,
      seminarHallAllocation
    })
  );

  navigate("/generate");
};



  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" sx={{ backgroundColor: "#f0f4f8" }}>
      <Paper elevation={6} sx={{ padding: 6, width: 700, textAlign: "center" }}>
        <Typography variant="h4" gutterBottom>
          Seat Allocation
        </Typography>

        {/* Semester Selection */}
        <FormControl component="fieldset" sx={{ mt: 2 }}>
          <FormLabel component="legend">Select Semester</FormLabel>
          <RadioGroup row value={semesterType} onChange={handleSemesterChange}>
            <FormControlLabel value="Even" control={<Radio />} label="Even" />
            <FormControlLabel value="Odd" control={<Radio />} label="Odd" />
          </RadioGroup>
        </FormControl>

        {/* Section Selection */}
        {semesterType && (
          <Box sx={{ mt: 3, textAlign: "left" }}>
            <Typography variant="h6">Select Sections and Enter Number of Students</Typography>
            {(semesterType === "Even" ? evenSections : oddSections).map((section) => (
              <Box key={section} sx={{ mt: 1 }}>
                <FormControlLabel
                  control={<Checkbox checked={selectedSections[section] !== undefined} onChange={handleSectionChange(section)} />}
                  label={section}
                />
                {selectedSections[section] !== undefined && (
                  <TextField
                    type="number"
                    size="small"
                    placeholder="Number of Students"
                    value={selectedSections[section]}
                    onChange={handleSectionInputChange(section)}
                    sx={{ ml: 2, width: 150 }}
                  />
                )}
              </Box>
            ))}
          </Box>
        )}

        {semesterType && (
  <Grid container spacing={4} sx={{ mt: 3 }}>
    
    {/* LEFT SIDE - Class Selection */}
    <Grid item xs={6}>
      <Typography variant="h6">Select Classes Available</Typography>
      {classes.map((className) => (
        <Box key={className}>
          <FormControlLabel
            control={
              <Checkbox
                checked={!!selectedClasses[className]}
                onChange={handleClassChange(className)}
              />
            }
            label={className}
          />
        </Box>
      ))}
    </Grid>

    {/* RIGHT SIDE - Seminar Hall Allocation */}
    {selectedClasses["Seminar Hall"] && (
      <Grid item xs={6}>
        <Typography variant="h6">
          Seminar Hall Allocation (Per Semester)
        </Typography>

        {Object.keys(selectedSections).map((sem) => (
          <Box key={sem} sx={{ mt: 1 }}>
            <Typography variant="body2">{sem}</Typography>
            <TextField
              type="number"
              size="small"
              placeholder="Max students"
              value={seminarHallAllocation[sem] || ""}
              onChange={(e) =>
                setSeminarHallAllocation((prev) => ({
                  ...prev,
                  [sem]: e.target.value
                }))
              }
              sx={{ width: 150 }}
            />
          </Box>
        ))}
      </Grid>
    )}
  </Grid>
)}



        {/* Generate Button */}
        {semesterType && (
          <Box sx={{ mt: 4 }}>
            <Button variant="contained" color="primary" onClick={handleGenerate}>
              Generate Seating
            </Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default Seat;
