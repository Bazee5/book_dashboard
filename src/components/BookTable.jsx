import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  TableContainer,
  Paper,
  TablePagination,
  Dialog,
  DialogTitle,
  DialogActions,
  Button,
  Box,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import { useState } from "react";
import { toast } from "react-toastify";

export default function BookTable({ books, onEdit, deleteMutation }) {
  const [page, setPage] = useState(0);
  const [rowsPerPage] = useState(10);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const handleDelete = () => {
    deleteMutation.mutate(deleteId, {
      onSuccess: () => {
        toast.success("Book deleted");
        setConfirmOpen(false);
      },
      onError: () => toast.error("Delete failed"),
    });
  };

  return (
    <>
      <TableContainer
        component={Paper}
        elevation={2}
        sx={{ borderRadius: 3, boxShadow: 2, mb: 2, background: "#fafbfc" }}
      >
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow sx={{ background: "#f5f5f5" }}>
              <TableCell sx={{ fontWeight: 600, color: "#333" }}>Title</TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#333" }}>Author</TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#333" }}>Genre</TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#333" }}>Year</TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#333" }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#333" }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {books
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((book) => (
                <TableRow
                  key={book._id}
                  hover
                  sx={{
                    transition: "background 0.2s",
                    '&:hover': { background: "#f1f3f4" },
                  }}
                >
                  <TableCell sx={{ py: 1.5 }}>{book.title}</TableCell>
                  <TableCell sx={{ py: 1.5 }}>{book.author}</TableCell>
                  <TableCell sx={{ py: 1.5 }}>{book.genre}</TableCell>
                  <TableCell sx={{ py: 1.5 }}>{book.year}</TableCell>
                  <TableCell sx={{ py: 1.5 }}>
                    <Box
                      sx={{
                        px: 1.5,
                        py: 0.5,
                        borderRadius: 2,
                        display: "inline-block",
                        fontWeight: 500,
                        color: book.status === "Available" ? "#388e3c" : "#d32f2f",
                        background: book.status === "Available" ? "#e8f5e9" : "#ffebee",
                        fontSize: "0.95rem",
                      }}
                    >
                      {book.status}
                    </Box>
                  </TableCell>
                  <TableCell sx={{ py: 1.5 }}>
                    <IconButton
                      color="primary"
                      onClick={() => onEdit(book)}
                      sx={{ mr: 1, borderRadius: 2, background: "#e3f2fd", '&:hover': { background: "#bbdefb" } }}
                    >
                      <Edit />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => {
                        setDeleteId(book._id);
                        setConfirmOpen(true);
                      }}
                      sx={{ borderRadius: 2, background: "#ffebee", '&:hover': { background: "#ffcdd2" } }}
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
        <TablePagination
          component="div"
          count={books.length}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[10]}
          sx={{ borderTop: "1px solid #eee" }}
        />
      </TableContainer>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle sx={{ fontWeight: 500 }}>Are you sure you want to delete this book?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)} sx={{ textTransform: "none" }}>Cancel</Button>
          <Button color="error" variant="contained" sx={{ textTransform: "none" }} onClick={handleDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
