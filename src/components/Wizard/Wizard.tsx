// src/components/Wizard/Wizard.tsx
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { WizardContainer, Step, Button, ProgressBar } from './Wizard.styled';

type FormData = { eventType: string; guests: number; budget: number; location: string };

const Wizard: React.FC = () => {
  const { register, handleSubmit, watch } = useForm<FormData>({
    defaultValues: { eventType: '' },
  });

  const [step, setStep] = useState(1);
  const onSubmit = (data: FormData) => {
    if (step < 4) setStep(step + 1);
    else console.log(data);
  };
  return (
    <WizardContainer>
      <ProgressBar step={step} />
      <form onSubmit={handleSubmit(onSubmit)}>
        <Step>
          {step === 1 &&
            <select {...register('eventType')}>
              <option value="Wedding">Wedding</option>
              <option value="Conference">Conference</option>
              <option value="Meetup">Meetup</option>
            </select>
          }
          {step === 2 && <input type="number" {...register('guests')} placeholder="Number of guests" />}
          {step === 3 && <input type="number" {...register('budget')} placeholder="KSh" />}
          {step === 4 && <input type="text" {...register('location')} placeholder="e.g., Nairobi" />}
          <Button type="submit">Next</Button>
        </Step>
      </form>
    </WizardContainer>
  );
};
export default Wizard;