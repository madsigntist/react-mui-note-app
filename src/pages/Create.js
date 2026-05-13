import React, { useState } from "react";
import {
  Typography,
  Button,
  Container,
  Box,
  TextField,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
} from "@mui/material";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import CloseIcon from "@mui/icons-material/Close";
import { useHistory } from "react-router-dom";
import { format } from "date-fns";

export default function Create() {
  const history = useHistory();
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [titleError, setTitleError] = useState(false);
  const [detailsError, setDetailsError] = useState(false);
  const [category, setCategory] = useState("reminder");

  const styles = {
    field: { marginTop: 2, marginBottom: 2, display: "block" },
    button: {
      backgroundColor: "#3b82f6",
      "&:hover": { backgroundColor: "#60a5fa", color: "#0f172a" },
    },
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setTitleError(false);
    setDetailsError(false);

    if (title === "") {
      setTitleError(true);
    }
    if (details === "") {
      setDetailsError(true);
    }

    if (title && details) {
      const date = format(new Date(), "MMM d, yyyy");
      fetch("/notes", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ title, details, category, date }),
      }).then(() => history.push("/"));
    }
  };

  return (
    <Container>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 1,
        }}
      >
        <Typography variant="h6" sx={{ color: "#94a3b8" }} component="h2">
          Create a New Note
        </Typography>
        <Button
          onClick={() => history.push("/")}
          sx={{
            minWidth: 0,
            color: "#64748b",
            "&:hover": { color: "#f87171" },
          }}
        >
          <CloseIcon />
        </Button>
      </Box>

      <Box
        component="form"
        noValidate
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <TextField
          sx={styles.field}
          label="Note Title"
          variant="outlined"
          fullWidth
          required
          error={titleError}
          onChange={(e) => setTitle(e.target.value)}
        />
        <TextField
          sx={styles.field}
          label="Note Details"
          variant="outlined"
          multiline
          rows={4}
          fullWidth
          required
          error={detailsError}
          onChange={(e) => setDetails(e.target.value)}
        />
        <FormControl sx={styles.field}>
          <FormLabel
            sx={{ color: "#94a3b8", "&.Mui-focused": { color: "#3b82f6" } }}
          >
            Note Category
          </FormLabel>
          <RadioGroup
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <FormControlLabel
              value="urgent"
              control={<Radio />}
              label="Urgent"
              sx={{ color: "#e2e8f0" }}
            />
            <FormControlLabel
              value="reminder"
              control={<Radio />}
              label="Reminder"
              sx={{ color: "#e2e8f0" }}
            />
            <FormControlLabel
              value="project-update"
              control={<Radio />}
              label="Project Update"
              sx={{ color: "#e2e8f0" }}
            />
          </RadioGroup>
        </FormControl>
        <Button
          sx={styles.button}
          type="submit"
          color="primary"
          variant="contained"
          endIcon={<KeyboardArrowRightIcon />}
        >
          Submit
        </Button>
      </Box>
    </Container>
  );
}
