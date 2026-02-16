import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Stack,
} from "@mui/material";

const Generate = () => {
  const location = useLocation();
  let { selectedSemesters, selectedClasses } = location.state || {};

  // fallback to localStorage
  if (!selectedSemesters || !selectedClasses) {
    const savedData = JSON.parse(localStorage.getItem("seatData") || "{}");
    selectedSemesters = savedData.selectedSections; // student numbers
    selectedClasses = savedData.selectedClasses;
  }

  if (!selectedSemesters || !selectedClasses) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <Typography variant="h5">
          No seating data received. Go back and select seats.
        </Typography>
      </Box>
    );
  }

  const generateSeats = () => {
    const allocations = {};
    const allData = JSON.parse(localStorage.getItem("seatData") || "{}");
    const selectedSemesters = allData.selectedSections;
    const selectedClasses = allData.selectedClasses;
    const seminarHallAllocation = allData.seminarHallAllocation || {};

    const normalClasses = Object.keys(selectedClasses).filter(
      (cls) => selectedClasses[cls] && cls !== "Seminar Hall"
    );

    Object.keys(selectedSemesters).forEach((sem) => {
      const totalStudents = parseInt(selectedSemesters[sem]);
      allocations[sem] = {};
      let startRoll = 1;

      // STEP 1: Allocate Seminar Hall First
      if (selectedClasses["Seminar Hall"]) {
        const shCount = parseInt(seminarHallAllocation[sem] || 0);
        if (shCount > 0) {
          allocations[sem]["Seminar Hall"] = `${startRoll} - ${startRoll + shCount - 1}`;
          startRoll += shCount;
        } else {
          allocations[sem]["Seminar Hall"] = "-";
        }
      }

      // STEP 2: Remaining Students
      const remaining = totalStudents - (startRoll - 1);
      const perClass = Math.ceil(remaining / normalClasses.length);

      normalClasses.forEach((cls, index) => {
        if (remaining <= 0) {
          allocations[sem][cls] = "-";
          return;
        }

        let seats =
          index === normalClasses.length - 1
            ? totalStudents - (startRoll - 1)
            : Math.min(perClass, totalStudents - (startRoll - 1));

        allocations[sem][cls] = `${startRoll} - ${startRoll + seats - 1}`;
        startRoll += seats;
      });
    });

    return allocations;
  };

  const [seatMap, setSeatMap] = useState(generateSeats());

  const activeClasses = Object.keys(selectedClasses).filter((cls) => selectedClasses[cls]);
  const hasSeminarHall = activeClasses.includes("Seminar Hall");
  const rotatableClasses = activeClasses.filter((cls) => cls !== "Seminar Hall");

  // Rotate Right
  const rotateRight = () => {
    const newMap = {};
    Object.keys(seatMap).forEach((sem) => {
      const row = rotatableClasses.map((cls) => seatMap[sem][cls]);
      const rotated = [row[row.length - 1], ...row.slice(0, row.length - 1)];
      newMap[sem] = {};

      if (hasSeminarHall) newMap[sem]["Seminar Hall"] = seatMap[sem]["Seminar Hall"];
      rotatableClasses.forEach((cls, i) => (newMap[sem][cls] = rotated[i]));
    });
    setSeatMap(newMap);
  };

  // Rotate Left
  const rotateLeft = () => {
    const newMap = {};
    Object.keys(seatMap).forEach((sem) => {
      const row = rotatableClasses.map((cls) => seatMap[sem][cls]);
      const rotated = [...row.slice(1), row[0]];
      newMap[sem] = {};

      if (hasSeminarHall) newMap[sem]["Seminar Hall"] = seatMap[sem]["Seminar Hall"];
      rotatableClasses.forEach((cls, i) => (newMap[sem][cls] = rotated[i]));
    });
    setSeatMap(newMap);
  };

  // Shuffle
  const shuffleSeats = () => {
    const newMap = {};
    Object.keys(seatMap).forEach((sem) => {
      const row = rotatableClasses.map((cls) => seatMap[sem][cls]);
      const shuffled = [...row].sort(() => Math.random() - 0.5);
      newMap[sem] = {};

      if (hasSeminarHall) newMap[sem]["Seminar Hall"] = seatMap[sem]["Seminar Hall"];
      rotatableClasses.forEach((cls, i) => (newMap[sem][cls] = shuffled[i]));
    });
    setSeatMap(newMap);
  };

  return (
    <Box display="flex" flexDirection="column" alignItems="center" minHeight="100vh" sx={{ backgroundColor: "#f0f4f8", padding: 4 }}>
      <Paper elevation={6} sx={{ padding: 4, width: "90%", maxWidth: 900, textAlign: "center" }}>
        <Typography variant="h4" gutterBottom>
          Generated Seating
        </Typography>
        <TableContainer component={Paper} sx={{ marginTop: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Semester / Class</TableCell>
                {activeClasses.map((cls) => (
                  <TableCell key={cls} align="center">{cls}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {Object.keys(seatMap).map((sem) => (
                <TableRow key={sem}>
                  <TableCell>{sem}</TableCell>
                  {activeClasses.map((cls) => (
                    <TableCell key={cls} align="center">{seatMap[sem][cls]}</TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Stack direction="row" spacing={2} justifyContent="center" sx={{ marginTop: 3 }}>
          <Button variant="contained" color="primary" onClick={rotateLeft}>
            Rotate L
          </Button>
          <Button variant="contained" color="primary" onClick={rotateRight}>
            Rotate R
          </Button>
          <Button variant="contained" color="secondary" onClick={shuffleSeats}>
            Shuffle
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};

export default Generate;
