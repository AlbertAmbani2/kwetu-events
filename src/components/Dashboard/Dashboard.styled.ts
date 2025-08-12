// src/components/Dashboard/Dashboard.styled.ts
import styled from 'styled-components';
export const DashboardContainer = styled.section`
  padding: 2rem;
  background: #f1faee;
`;
export const Card = styled.div`
  background: white;
  border: 1px solid #2a9d8f;
  border-radius: 5px;
  padding: 1rem;
  margin: 1rem 0;
  display: flex;
  gap: 1rem;
  img { width: 100px; height: 100px; object-fit: cover; }
  div { flex: 1; }
  h3 { color: #e63946; margin: 0; }
  p { color: #1d3557; }
`;
export const Button = styled.button`
  background: #f4a261;
  color: white;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 5px;
`;
export const MapContainer = styled.div`
  height: 300px;
  width: 100%;
  margin-top: 1rem;
  border: 1px solid #2a9d8f;
  border-radius: 5px;
`;