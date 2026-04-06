import { Avatar, Card, CardActionArea, CardContent, Grid, Typography } from "@mui/material";

interface Barber {
  id: string;
  name: string;
  avatar?: string;
}

interface Props {
  barbers: Barber[];
  selectedBarber?: string;
  onSelect: (barber: Barber) => void;
}

export default function BarberSelector({ barbers, selectedBarber, onSelect }: Props) {
  return (
    <Grid container spacing={2}>
      {barbers.map((barber) => (
        <Grid item xs={6} md={3} key={barber.id}>
          <Card
            sx={{
              border: selectedBarber === barber.id ? "2px solid #c59d5f" : "1px solid #ddd",
              textAlign: "center",
            }}
          >
            <CardActionArea onClick={() => onSelect(barber)}>
              <CardContent>
                <Avatar
                  src={barber.avatar}
                  sx={{ width: 64, height: 64, margin: "0 auto", mb: 1 }}
                />

                <Typography>{barber.name}</Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}