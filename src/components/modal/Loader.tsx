export const Loader = () => {
  return (
    <span
      role="status"
      aria-label="Sending message"
      className="inline-flex items-center gap-2"
    >
      <span
        aria-hidden="true"
        className="h-5 w-5 animate-spin rounded-full border-2 border-[#0c0c1d]/30 border-t-[#0c0c1d]"
      />
      <span>Sending...</span>
    </span>
  );
};
