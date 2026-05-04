import './App.css'

const response = await fetch('https://api.freeapi.app/api/v1/public/meals')
const data = await response.json();
const meals = data.data.data
console.log(meals);


function App() {
 
  return (
    <div className="page-wrapper">

      {/* header */}
      <header className="main-header">
        <h1> Global Kitchen</h1>
        <p>Explore {meals.length} delicious recipes</p>
      </header>

      {/* meal grid */}
      <div className="meal-grid">

        {/* map on meals */}
        {meals.map((meal) => (

         //create card 
          <div key={meal.idMeal} className="meal-card">

            <div className="image-container">
              <img src={meal.strMealThumb} alt={meal.strMeal} />
              <span className="category-tag">{meal.strCategory}</span>
            </div>

            {/* meal info */}
            <div className="meal-info">
              <span className="area-label">{meal.strArea} Cuisine</span>
              <h2>{meal.strMeal}</h2>

              <div className="recipe-preview">
                {/* show only 100  */}
                <p>{meal.strInstructions.substring(0, 100)}...</p>
              </div>

              <div className="footer-links">
                <a href={meal.strYoutube} target="_blank" className="btn-youtube">
                  Watch Video
                </a>
                <button className="btn-details">View Recipe</button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
