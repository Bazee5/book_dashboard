import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Avatar,
  IconButton,
} from "@mui/material";
import MenuBookIcon from "@mui/icons-material/MenuBook";

export default function Navbar() {
  return (
    <AppBar
      position="static"
      sx={{
        mb: 3,
        background: "linear-gradient(90deg, #0D1B2A, #1B263B)",
        boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Left Logo + Title */}
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <MenuBookIcon sx={{ mr: 1, fontSize: 30, color: "#F4CBA4" }} />
          <Typography
            variant="h6"
            component="div"
            sx={{ fontWeight: "bold", color: "#F4CBA4" }}
          >
            Book Dashboard
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
