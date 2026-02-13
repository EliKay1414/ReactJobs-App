import { ClipLoader } from 'react-spinners'; // Updated import
import type { CSSProperties } from 'react'; // Import CSSProperties type

// Define the type for the component's props
interface SpinnerProps {
  loading: boolean;
}

// Explicitly type the css override object
const override: CSSProperties = { // Use CSSProperties type
  display: 'block',
  margin: '100px auto',
};

// Apply the SpinnerProps interface to the component
const Spinner = ({ loading }: SpinnerProps) => { // Type the props here
  return (
    <ClipLoader color='#4338ca' loading={loading} cssOverride={override} size={150} />
  );
};

export default Spinner;
