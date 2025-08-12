import { Hero, Stats } from './Homepage.styled'

const Homepage: React.FC = () => (
  <Hero>
    <h1>Plan Your Perfect Event Now!</h1>
    <button>Start Planning</button>
    <Stats><span>500+ Events Planned</span><span>50% Time Saved</span><span>24/7 Support</span></Stats>

  </Hero>
);
export default Homepage;