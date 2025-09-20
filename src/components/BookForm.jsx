import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { toast } from "react-toastify";

export default function BookForm({
  open,
  handleClose,
  editBook,
  addMutation,
  updateMutation,
}) {
  const {
    handleSubmit,
    control,
    reset,
    setValue,
  } = useForm({
    defaultValues: {
      title: "",
      author: "",
      genre: "Fiction",
      year: "",
      status: "Available",
    },
  });

  // Prefill form when editing
  if (editBook) {
    setValue("title", editBook.title);
    setValue("author", editBook.author);
    setValue("genre", editBook.genre);
    setValue("year", editBook.year);
    setValue("status", editBook.status);
  }

  const onSubmit = (data) => {
    if (editBook) {
      updateMutation.mutate(
        { id: editBook._id, book: data },
        {
          onSuccess: () => {
            toast.success("Book updated");
            handleClose();
            reset();
          },
          onError: () => toast.error("Update failed"),
        }
      );
    } else {
      addMutation.mutate(data, {
        onSuccess: () => {
          toast.success("Book added");
          handleClose();
          reset();
        },
        onError: () => toast.error("Add failed"),
      });
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} PaperProps={{ sx: { borderRadius: 3, p: 1 } }}>
      <DialogTitle sx={{ fontWeight: 600, letterSpacing: 0.5, pb: 0 }}>{editBook ? "Edit Book" : "Add Book"}</DialogTitle>
      <DialogContent sx={{ pt: 2, pb: 1 }}>
        <form>
          <Controller
            name="title"
            control={control}
            rules={{ required: "Title is required" }}
            render={({ field, fieldState }) => (
              <TextField
                label="Title"
                fullWidth
                margin="normal"
                {...field}
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                variant="outlined"
                size="small"
                InputProps={{ sx: { borderRadius: 2, background: "#f5f5f5" } }}
              />
            )}
          />
          <Controller
            name="author"
            control={control}
            rules={{ required: "Author is required" }}
            render={({ field, fieldState }) => (
              <TextField
                label="Author"
                fullWidth
                margin="normal"
                {...field}
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                variant="outlined"
                size="small"
                InputProps={{ sx: { borderRadius: 2, background: "#f5f5f5" } }}
              />
            )}
          />
          <Controller
            name="genre"
            control={control}
            render={({ field }) => (
              <TextField
                select
                label="Genre"
                fullWidth
                margin="normal"
                {...field}
                variant="outlined"
                size="small"
                InputProps={{ sx: { borderRadius: 2, background: "#f5f5f5" } }}
              >
                <MenuItem value="Fiction">Fiction</MenuItem>
                <MenuItem value="Non-Fiction">Non-Fiction</MenuItem>
                <MenuItem value="Sci-Fi">Sci-Fi</MenuItem>
                <MenuItem value="Romance">Romance</MenuItem>
              </TextField>
            )}
          />
          <Controller
            name="year"
            control={control}
            rules={{ required: "Year is required" }}
            render={({ field, fieldState }) => (
              <TextField
                label="Published Year"
                type="number"
                fullWidth
                margin="normal"
                {...field}
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                variant="outlined"
                size="small"
                InputProps={{ sx: { borderRadius: 2, background: "#f5f5f5" } }}
              />
            )}
          />
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <TextField
                select
                label="Status"
                fullWidth
                margin="normal"
                {...field}
                variant="outlined"
                size="small"
                InputProps={{ sx: { borderRadius: 2, background: "#f5f5f5" } }}
              >
                <MenuItem value="Available">Available</MenuItem>
                <MenuItem value="Issued">Issued</MenuItem>
              </TextField>
            )}
          />
        </form>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={handleClose} sx={{ textTransform: "none" }}>Cancel</Button>
        <Button variant="contained" sx={{ textTransform: "none", borderRadius: 2, fontWeight: 500 }} onClick={handleSubmit(onSubmit)}>
          {editBook ? "Update" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
