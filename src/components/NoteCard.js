import React from "react";
import {
  Card,
  CardHeader,
  CardContent,
  IconButton,
  Typography,
} from "@mui/material";
import { DeleteOutlined } from "@mui/icons-material";

const CATEGORY_COLORS = {
  urgent: "#f87171",
  reminder: "#fbbf24",
  "project-update": "#60a5fa",
};

function getCategoryColor(category) {
  return CATEGORY_COLORS[category] || "#64748b";
}

export default function NoteCard({ note, handleDelete }) {
  const borderColor = getCategoryColor(note.category);
  const categoryLabel = note.category
    ? note.category.replace(/-/g, " ")
    : "uncategorized";

  return (
    <Card
      elevation={0}
      sx={{
        border: `1px solid ${borderColor}`,
        backgroundColor: "#1e293b",
        borderRadius: "0.5rem",
      }}
    >
      <CardHeader
        action={
          <IconButton
            onClick={() => handleDelete(note.id)}
            size="small"
            sx={{ color: "#64748b", "&:hover": { color: "#f87171" } }}
          >
            <DeleteOutlined fontSize="small" />
          </IconButton>
        }
        title={
          <Typography
            variant="subtitle1"
            sx={{ color: "#e2e8f0", fontWeight: 600, fontSize: "0.95rem" }}
          >
            {note.title}
          </Typography>
        }
        subheader={
          <Typography
            variant="caption"
            sx={{
              color: borderColor,
              fontWeight: 600,
              textTransform: "capitalize",
              letterSpacing: "0.04em",
            }}
          >
            {categoryLabel}
          </Typography>
        }
        sx={{ paddingBottom: 0 }}
      />
      <CardContent sx={{ paddingTop: 1 }}>
        <Typography
          variant="body2"
          sx={{ color: "#94a3b8", marginBottom: note.date ? 1.5 : 0 }}
        >
          {note.details}
        </Typography>
        {note.date && (
          <Typography
            variant="caption"
            sx={{ color: "#475569", display: "block", textAlign: "right" }}
          >
            {note.date}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
