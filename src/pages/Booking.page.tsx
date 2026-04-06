import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Typography, CircularProgress } from "@mui/material";
import { getBySlug, type Company } from "../services/company.service";
import { getBarbers, type Barbers } from "../services/users.service";
import { getOfferings, type Offering } from "../services/offerings.service";
import { useToast } from "../context/toast.context";
import { getUserMessageForApiError } from "../utils/api-error";

export default function BookingPage() {
  const { slug } = useParams();

  const { showToast } = useToast();

  const [company, setCompany]     = useState<Company | null>(null);
  const [barbers, setBarbers]     = useState<Barbers | null>(null);
  const [offerings, setOfferings] = useState<Offering | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCompany() {
      if (!slug) return;

      try {
        const company   = await getBySlug(slug);
        const barbers   = await getBarbers(company.id);
        const offerings = await getOfferings(company.id);
        
        setCompany(company);
        setBarbers(barbers);
        setOfferings(offerings);
      } catch (error: unknown) {
        showToast(getUserMessageForApiError(error), "error");
      } finally {
        setLoading(false);
      }
    }

    loadCompany();
  }, [slug]);

  if (loading) {
    return (
      <Container sx={{ mt: 5 }}>
        <CircularProgress />
      </Container>
    );
  }

  if (!company) {
    return (
      <Container sx={{ mt: 5 }}>
        <Typography variant="h5">
          Barbearia não encontrada
        </Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4">
        {company.name}
      </Typography>
    </Container>
  );
}