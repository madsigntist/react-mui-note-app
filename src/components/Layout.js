import { useHistory } from "react-router-dom";
import {
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  useTheme,
} from "@mui/material";
import { SubjectOutlined, AddCircleOutlineOutlined } from "@mui/icons-material";
import { useLocation } from "react-router-dom/cjs/react-router-dom.min";
import { format } from "date-fns";

const menuItems = [
  { text: "My Notes", icon: <SubjectOutlined />, path: "/" },
  { text: "Create Note", icon: <AddCircleOutlineOutlined />, path: "/create" },
];

export default function Layout({ children }) {
  const history = useHistory();
  const location = useLocation();
  const theme = useTheme();

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <AppBar
        sx={{
          backgroundColor: "#1e293b",
          borderBottom: "1px solid #334155",
          boxShadow: "none",
        }}
        elevation={0}
        position="fixed"
      >
        <Toolbar>
          <Typography
            sx={{
              color: "#94a3b8",
              fontSize: "0.875rem",
              display: { xs: "none", sm: "block" },
            }}
          >
            {format(new Date(), "do MMMM yyyy")}
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Box sx={{ display: "flex", gap: 0.5 }}>
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <IconButton
                  key={item.text}
                  onClick={() => history.push(item.path)}
                  aria-label={item.text}
                  sx={{
                    color: isActive ? "#3b82f6" : "#64748b",
                    backgroundColor: isActive
                      ? "rgba(59,130,246,0.12)"
                      : "transparent",
                  }}
                >
                  {item.icon}
                </IconButton>
              );
            })}
          </Box>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          flexGrow: 1,
          backgroundColor: "#0f172a",
          minHeight: "100vh",
          padding: 3,
        }}
      >
        <Box sx={theme.mixins.toolbar} />
        {children}
      </Box>
    </Box>
  );
}
