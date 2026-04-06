import { Card, CardActionArea, CardContent, Typography, Grid } from "@mui/material";

interface Service {
  id: string;
  name: string;
  duration: number;
  price: number;
}

interface Props {
  services: Service[];
  selectedService?: string;
  onSelect: (service: Service) => void;
}

export default function ServiceSelector({ services, selectedService, onSelect }: Props) {
  return (
    <Grid container spacing={2}>
      {services.map((service) => (
        <Grid item xs={12} sm={6} md={4} key={service.id}>
          <Card
            sx={{
              border: selectedService === service.id ? "2px solid #c59d5f" : "1px solid #ddd",
            }}
          >
            <CardActionArea onClick={() => onSelect(service)}>
              <CardContent>
                <Typography variant="h6">{service.name}</Typography>

                <Typography variant="body2">
                  {service.duration} min
                </Typography>

                <Typography variant="subtitle1" sx={{ mt: 1 }}>
                  R$ {service.price}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}