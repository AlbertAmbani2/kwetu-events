import { useState } from "react";
import { HubContainer, Tab, Calendar as StyledCalendar } from "./PlanningHub.styled";
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css'; // Import styles

const localizer = momentLocalizer(moment);
const PlanningHub: React.FC = () => {
    const [tab, setTab] = useState('timeline');
    const events = [{ title: 'Book venue', start: new Date(), end: new Date() }];
    return (
        <HubContainer>
            <div>
                <Tab active={tab === 'timeline'} onClick={() => setTab('timeline')}>Timeline</Tab>
                <Tab active={tab === 'budget'} onClick={() => setTab('budget')}>Budget</Tab>
                <Tab active={tab === 'vendors'} onClick={() => setTab('vendors')}>Vendors</Tab>
            </div>
            {tab === 'timeline' && (
                <StyledCalendar>
                    <Calendar
                        localizer={localizer} // Add localizer prop
                        events={events}
                        startAccessor="start"
                        endAccessor="end"
                    />
                </StyledCalendar>
            )}
            {tab === 'budget' && <p>Budget: KSh 300,000</p>}
            {tab === 'vendors' && <p>Contact: Kwa Mathee</p>}
        </HubContainer>
    );
};

export default PlanningHub;