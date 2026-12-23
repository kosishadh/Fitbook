interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

export default function ErrorMessage({
  message,
  onRetry,
}: ErrorMessageProps) {
  return (
    <section className="error-message" role="alert">
      <p>{message}</p>
      <button type="button" className="btn btn-dark" onClick={onRetry}>
        Try again
      </button>
    </section>
  );
}
