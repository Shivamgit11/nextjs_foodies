import Link from "next/link";

export default function MealsPage() {
  const meals = [
    {
      slug: "spaghetti-carbonara",
      title: "Spaghetti Carbonara",
      chef: "Chef John",
      description:
        "A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper.",
    },
    {
      slug: "chicken-tikka-masala",
      title: "Chicken Tikka Masala",
      chef: "Chef Maria",
      description:
        "A delicious Indian curry made with tender chicken pieces in a rich tomato-based sauce.",
    },
    {
      slug: "beef-stroganoff",
      title: "Beef Stroganoff",
      chef: "Chef Pierre",
      description:
        "A traditional Russian dish made with tender beef in a creamy mushroom sauce.",
    },
  ];
  return (
    <div>
      <h1>Discover Amazing Meals</h1>
      <p>
        Explore our collection of mouth-watering recipes from around the world,
        curated by talented chefs.
      </p>
      <div className="grid grid-cols-4 mt-[2rem] gap-[1rem]">
        {meals.map((meal) => (
          <div
            key={meal.slug}
            style={{
              border: "1px solid #ccc",
              padding: "1rem",
              marginBottom: "1rem",
              borderRadius: "8px",
            }}
          >
            <h2>{meal.title}</h2>
            <p>
              <strong>Chef:</strong> {meal.chef}
            </p>
            <Link href={`/meals/${meal.slug}`} className="bg-[#007bff] text-white px-4 py-2 rounded hover:bg-[#0056b3] text-bold">
              View Recipe
            </Link>
            <p>{meal.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
