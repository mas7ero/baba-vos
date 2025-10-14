interface LoadingSpinnerProps {
  message?: string;
}

function LoadingSpinner({ message = 'Loading' }: LoadingSpinnerProps) {
  return (
    <div className="loading-spinner__wrapper">
      <div className="loading-spinner glow-pulse" />
      <p className="loading-spinner__message">{message}</p>
    </div>
  );
}

export default LoadingSpinner;
