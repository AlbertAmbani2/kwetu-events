import { BookingContainer, Form, Button } from "./Booking.styled";

const Booking: React.FC = () => (
    <BookingContainer>
        <h2>Book Sarova Hotel</h2>
        <Form>
            <input type="text" placeholder="PHONE NUMBER" />
            <Button>Confirm Payment</Button>
        </Form>
    </BookingContainer>
);
export default Booking;