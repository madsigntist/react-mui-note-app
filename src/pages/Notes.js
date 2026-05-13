import React, { useEffect, useState } from "react";
import { Container, Box, Typography, Button } from "@mui/material";
import NoteCard from "../components/NoteCard";
import Masonry from "react-masonry-css";

const FILTERS = [
  { label: "All", value: "all" },
  { label: "Urgent", value: "urgent" },
  { label: "Reminder", value: "reminder" },
  { label: "Project Update", value: "project-update" },
];

const FILTER_COLORS = {
  urgent: "#f87171",
  reminder: "#fbbf24",
  "project-update": "#60a5fa",
  all: "#3b82f6",
};

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    fetch("/notes")
      .then((res) => res.json())
      .then((data) => setNotes(data));
  }, []);

  const handleDelete = async (id) => {
    await fetch("/notes/" + id, {
      method: "DELETE",
    });
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const filteredNotes =
    activeFilter === "all"
      ? notes
      : notes.filter((note) => note.category === activeFilter);

  const breakpoint = {
    default: 3,
    1100: 2,
    700: 1,
  };

  return (
    <Container>
      <Box
        sx={{
          display: "flex",
          gap: 1,
          flexWrap: "wrap",
          marginBottom: 3,
        }}
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.value;
          const color = FILTER_COLORS[filter.value];
          return (
            <Button
              key={filter.value}
              size="small"
              onClick={() => setActiveFilter(filter.value)}
              sx={{
                borderRadius: "2rem",
                border: `1px solid ${isActive ? color : "#334155"}`,
                backgroundColor: isActive ? `${color}22` : "transparent",
                color: isActive ? color : "#64748b",
                fontWeight: 600,
                fontSize: "0.75rem",
                textTransform: "capitalize",
                px: 1.5,
                "&:hover": {
                  backgroundColor: `${color}22`,
                  borderColor: color,
                  color: color,
                },
              }}
            >
              {filter.label}
            </Button>
          );
        })}
      </Box>

      {filteredNotes.length === 0 && (
        <Typography sx={{ color: "#475569", mt: 4, textAlign: "center" }}>
          No notes in this category.
        </Typography>
      )}

      <Masonry
        breakpointCols={breakpoint}
        className="my-masonry-grid"
        columnClassName="my-masonry-grid_column"
      >
        {filteredNotes.map((note) => (
          <div key={note.id}>
            <NoteCard note={note} handleDelete={handleDelete} />
          </div>
        ))}
      </Masonry>
    </Container>
  );
}
