import { useHistory } from "react-router-dom";
import {
  Box,
  Drawer,
  Typography,
  List,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  AppBar,
  Toolbar,
  useTheme,
  Avatar,
} from "@mui/material";
import { SubjectOutlined, AddCircleOutlineOutlined } from "@mui/icons-material";
import { useLocation } from "react-router-dom/cjs/react-router-dom.min";
import { format } from "date-fns";

const drawerWidth = 240;

const styles = {
  page: {
    backgroundColor: "#f5f5f5",
    width: "100%",
    padding: 3,
  },
  drawer: {
    width: drawerWidth,
    ".MuiDrawer-paper": {
      width: drawerWidth,
    },
  },
  root: {
    display: "flex",
  },
  active: {
    backgroundColor: "#f4f4f4",
  },
  title: {
    padding: 2,
  },
};

export default function Layout({ children }) {
  const history = useHistory();
  const location = useLocation();
  const theme = useTheme();

  const menuItems = [
    {
      text: "My Notes",
      icon: <SubjectOutlined color="secondary" />,
      path: "/",
    },
    {
      text: "Create Note",
      icon: <AddCircleOutlineOutlined color="secondary" />,
      path: "/create",
    },
  ];

  return (
    <Box sx={styles.root}>
      <AppBar sx={{ width: `calc(100% - ${drawerWidth}px)` }} elevation={0}>
        <Toolbar>
          <Typography sx={{ flexGrow: 1 }}>
            Today is the {format(new Date(), "do MMMM Y")}
          </Typography>
          <Typography>Signtist</Typography>
          <Avatar src="/broken-image.jpg" sx={{ marginLeft: 2 }} />
        </Toolbar>
      </AppBar>
      <Drawer sx={styles.drawer} variant="permanent" anchor="left">
        <Box>
          <Typography variant="h5" sx={styles.title}>
            Zombi Notes
          </Typography>
        </Box>
        {/* list / links */}
        <List>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.text}
              onClick={() => history.push(item.path)}
              sx={location.pathname === item.path ? styles.active : null}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
      <Box sx={styles.page}>
        <Box sx={theme.mixins.toolbar} />
        {children}
      </Box>
    </Box>
  );
}
