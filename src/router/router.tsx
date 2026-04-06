import { createBrowserRouter } from "react-router-dom";
import BookingPage from "../pages/Booking.page";
import NotFoundPage from "../pages/NotFound.page";

export const router = createBrowserRouter([
  {
    path: "/:slug",
    element: <BookingPage />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);