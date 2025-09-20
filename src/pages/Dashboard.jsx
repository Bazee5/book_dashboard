import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getBooks,
  addBook,
  updateBook,
  deleteBook,
} from "../network/booksApi";
import { Container, Grid, TextField, MenuItem, Button, CircularProgress, Box, Paper, Typography, Divider } from "@mui/material";
import BookTable from "../components/BookTable";
import BookForm from "../components/BookForm";

export default function Dashboard() {
  const queryClient = useQueryClient();

  const [openForm, setOpenForm] = useState(false);
  const [editBook, setEditBook] = useState(null);

  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["books"],
    queryFn: async () => {
      const res = await getBooks();
      return res.data;
    },
  });

  const addMutation = useMutation({ mutationFn: addBook, onSuccess: () => queryClient.invalidateQueries({ queryKey: ["books"] }) });
  const updateMutation = useMutation({ mutationFn: ({ id, book }) => updateBook(id, book), onSuccess: () => queryClient.invalidateQueries({ queryKey: ["books"] }) });
  const deleteMutation = useMutation({ mutationFn: deleteBook, onSuccess: () => queryClient.invalidateQueries({ queryKey: ["books"] }) });

  if (isLoading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
        <CircularProgress size={48} thickness={4} />
      </Box>
    );
  if (isError)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
        <Typography color="error" variant="h6">Error fetching books</Typography>
      </Box>
    );

  let filteredBooks = data || [];
  if (search) filteredBooks = filteredBooks.filter(b => b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase()));
  if (genreFilter !== "All") filteredBooks = filteredBooks.filter(b => b.genre === genreFilter);
  if (statusFilter !== "All") filteredBooks = filteredBooks.filter(b => b.status === statusFilter);

  return (
    <Container maxWidth="lg" sx={{ mt: 6, mb: 6 }}>
      <Paper elevation={4} sx={{ borderRadius: 4, p: { xs: 2, md: 4 }, boxShadow: 3 }}>
        <Typography variant="h4" fontWeight={600} sx={{ mb: 2, letterSpacing: 0.5, color: "#1a202c" }}>
          Book Dashboard
        </Typography>
        <Divider sx={{ mb: 3 }} />
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="Search by title or author"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              variant="outlined"
              size="small"
              InputProps={{ sx: { borderRadius: 2, background: "#f5f5f5" } }}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField
              select
              fullWidth
              label="Genre"
              value={genreFilter}
              onChange={(e) => setGenreFilter(e.target.value)}
              variant="outlined"
              size="small"
              InputProps={{ sx: { borderRadius: 2, background: "#f5f5f5" } }}
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Fiction">Fiction</MenuItem>
              <MenuItem value="Non-Fiction">Non-Fiction</MenuItem>
              <MenuItem value="Sci-Fi">Sci-Fi</MenuItem>
              <MenuItem value="Romance">Romance</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField
              select
              fullWidth
              label="Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              variant="outlined"
              size="small"
              InputProps={{ sx: { borderRadius: 2, background: "#f5f5f5" } }}
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Available">Available</MenuItem>
              <MenuItem value="Issued">Issued</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button
              fullWidth
              variant="contained"
              color="primary"
              size="large"
              sx={{ borderRadius: 2, textTransform: "none", fontWeight: 500, boxShadow: 1 }}
              onClick={() => setOpenForm(true)}
            >
              Add Book
            </Button>
          </Grid>
        </Grid>
        <BookTable
          books={filteredBooks}
          onEdit={(book) => {
            setEditBook(book);
            setOpenForm(true);
          }}
          deleteMutation={deleteMutation}
        />
        <BookForm
          open={openForm}
          handleClose={() => {
            setOpenForm(false);
            setEditBook(null);
          }}
          editBook={editBook}
          addMutation={addMutation}
          updateMutation={updateMutation}
        />
      </Paper>
    </Container>
  );
}
