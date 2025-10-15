const Home = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center gap-4">
      {/* Hero */}
      <h1 className="text-4xl sm:text-5xl font-bold text-foreground font-brand">
        Decision Ledger
      </h1>
      <p className="text-xl sm:text-2xl text-muted-foreground/50 font-heading">
        Welcome!
      </p>

      {/* Instructions */}
      <div className="max-w-md mx-auto space-y-2 border border-border rounded-md p-4">
        <h2 className="text-lg font-bold text-foreground font-brand">
          Instructions
        </h2>
        <p className="text-muted-foreground text-sm">
          1. Upload a CSV of transactions
        </p>
        <p className="text-muted-foreground text-sm">
          2. Wait for the app to process the data
        </p>
        <p className="text-muted-foreground text-sm">
          3. View the results on the "Decision Ledger" page
        </p>
      </div>
    </div>
  );
};

export default Home;
