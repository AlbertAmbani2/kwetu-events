import { DashboardContainer, Card, Button } from './Dashboard.styled';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';

const customIcon = new L.Icon({
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});


const Dashboard: React.FC = () => (
    <DashboardContainer>
        <h2>Recommended Venues</h2>
        <Card>
            <img src="placeholder.jpg" alt="Venue" />
            <div>
                <h3>Sarova Hotel</h3>
                <p>KSh 200,000 | Nairobi | 4.5 stars</p>
                <Button>Book Now</Button>
            </div>
        </Card>

        <Card>
            <img src="placeholder.jpg" alt="Venue" />
            <div>
                <h3>Kwa Mathee</h3>
                <p>KSh 50,000 | Catering | 4 star</p>
                <Button>Book Now</Button>
            </div>
        </Card>
        <MapContainer center={[-1.2921, 36.8219]} zoom={10} scrollWheelZoom={false}>
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <Marker position={[-1.2921, 36.8219]} icon={customIcon} />
        </MapContainer>
    </DashboardContainer>
);
export default Dashboard;