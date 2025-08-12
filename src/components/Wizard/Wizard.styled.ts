// src/components/Wizard/Wizard.styled.ts
import styled from 'styled-components';
export const WizardContainer = styled.section`
  padding: 2rem;
  background: #f1faee;
  max-width: 600px;
  margin: 1rem auto;
`;
export const Step = styled.div`
  margin-bottom: 1.5rem;
  h2 { color: #e63946; font-size: 1.5rem; }
  select, input { width: 100%; padding: 0.8rem; border: 1px solid #2a9d8f; border-radius: 5px; }
`;
export const Button = styled.button`
  background: #f4a261;
  color: white;
  padding: 1rem 2rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
`;
export const ProgressBar = styled.div<{ step: number }> `
  height: 5px;
  background: #2a9d8f;
  width: ${({ step }) => `${(step / 4) * 100}%`};
  `;