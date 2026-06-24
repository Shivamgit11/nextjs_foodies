export default async function MealDetailsPage({ params }) {
  const { slug } = await params;

  return (
    <div>
      <h1>Meal Details</h1>

      <p>
        You&apos;re viewing the meal: <strong>{slug}</strong>
      </p>

      <p>
        This page was dynamically generated based on the URL parameter!
      </p>

      <div
        style={{
          backgroundColor: "#f0f8ff",
          padding: "1rem",
          borderRadius: "8px",
          marginTop: "1rem",
        }}
      >
        <h3>How this works:</h3>

        <p>
          The URL &apos;/meals/{slug}&apos; automatically passes &apos;{slug}&lsquo; as a parameter
          to this page component.
        </p>

        <p>
          We can use this parameter to fetch specific meal data and customise
          component.
        </p>
      </div>
    </div>
  );
}