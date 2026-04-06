import { Button, Grid } from "@mui/material";

interface Props {
  slots: string[];
  selectedSlot?: string;
  onSelect: (slot: string) => void;
}

export default function TimeSlots({ slots, selectedSlot, onSelect }: Props) {
  return (
    <Grid container spacing={2}>
      {slots.map((slot) => (
        <Grid item xs={4} md={2} key={slot}>
          <Button
            variant={selectedSlot === slot ? "contained" : "outlined"}
            fullWidth
            onClick={() => onSelect(slot)}
          >
            {slot}
          </Button>
        </Grid>
      ))}
    </Grid>
  );
}