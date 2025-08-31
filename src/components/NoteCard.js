import React from "react";
import {
  Card,
  CardHeader,
  CardContent,
  IconButton,
  Typography,
  Avatar,
} from "@mui/material";
import { DeleteOutlined } from "@mui/icons-material";
import { red, green, blue, grey } from "@mui/material/colors";

const styles = {
  categoryColor: {
    border: (note) => {
      if (note.category === "work") {
        return "1px solid red";
      }
      if (note.category === "money") {
        return "1px solid green";
      }
      if (note.category === "todos") {
        return "1px solid blue";
      }
      return "1px solid gray";
    },
  },
  avatarColor: {
    backgroundColor: (note) => {
      if (note.category === "work") {
        return red[500];
      }
      if (note.category === "money") {
        return green[500];
      }
      if (note.category === "todos") {
        return blue[500];
      }
      return grey[500];
    },
  },
};

export default function NoteCard({ note, handleDelete }) {
  return (
    <Card elevation={1} sx={{ border: styles.categoryColor.border(note) }}>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: styles.avatarColor.backgroundColor(note) }}>
            {note.category[0].toUpperCase()}
          </Avatar>
        }
        action={
          <IconButton onClick={() => handleDelete(note.id)}>
            <DeleteOutlined />
          </IconButton>
        }
        title={note.title}
        subheader={note.category}
      />
      <CardContent>
        <Typography variant="body2" color="textSecondary">
          {note.details}
        </Typography>
      </CardContent>
    </Card>
  );
}
