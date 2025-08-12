// src/components/PlanningHub/PlanningHub.styled.ts
import styled from 'styled-components';
export const HubContainer = styled.section`
  padding: 2rem;
  background: #f1faee;
`;
export const Task = styled.div`
  display: flex;
  gap: 1rem;
  margin: 1rem 0;
  input[type="checkbox"] { accent-color: #2a9d8f; }
  p { color: #1d3557; }
`;
export const Tab = styled.button<{ active: boolean }>`
  background: ${({ active }) => (active ? '#f4a261' : '#e63946')};
  color: white;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 5px;
  margin-right: 0.5rem;
`;

export const Calendar = styled.div`
  margin-top: 1rem; height: 400px; border: 1px solid #2a9d8f; border-radius: 5px;
`;