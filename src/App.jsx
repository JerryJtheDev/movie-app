import React, { useState, useEffect, useCallback } from "react";

import MoviesList from "./components/MoviesList";
import AddMovie from "./components/AddMovie";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMoviesHandler = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    //Fetch method is a built in function the browser gives us to make http requests
    //We can use it to fetch data from an API
    //The default http method is get
    //A second method can be added to the fetch method to specify the http method
    //The fetch method returns a promise that resolves to the Response to that request, whether it is successful or not.
    //We can use the then method to get the data from the response
    //The response object has a json method that returns a promise that resolves to the JSON data
    //We can use another then method to get the JSON data
    //Finally we can use the catch method to handle any errors that may occur during the fetch process
    try {
      const response = await fetch(
        "https://react-http-86709-default-rtdb.firebaseio.com/movies.json"
      );
      if (!response.ok) {
        throw new Error("Failed to fetch movies.");
      }
      const data = await response.json();

      const loadedMovies = [];
      for (const key in data) {
        loadedMovies.push({
          id: key,
          title: data[key].title,
          openingText: data[key].openingText,
          releaseDate: data[key].releaseDate,
        });
      }

      setMovies(loadedMovies);
      setError(null);
    } catch (error) {
      setError(error.message);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchMoviesHandler();
  }, [fetchMoviesHandler]);

  async function addMovieHandler(movie) {
    try {
      const response = await fetch(
        "https://react-http-86709-default-rtdb.firebaseio.com/movies.json",
        {
          method: "POST",
          body: JSON.stringify(movie),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add movie.");
      }

      const data = await response.json();
      console.log(data);

      // Re-fetch movies after successful POST so MoviesList shows the latest data
      fetchMoviesHandler();
      // Alternatively, append to state directly:
      // setMovies(prev => [...prev, { id: data.name, ...movie }]);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    }
  }

  //Conditional rendering
  //If the movies array is empty, we show a message saying no movies found
  //If there are movies, we show the MoviesList component with the movies prop
  //If there is an error, we show the error message
  //If isLoading is true, we show a loading message

  let content = <p>Found no movies.</p>;

  if (movies.length > 0) {
    content = <MoviesList movies={movies} />;
  }
  if (error) {
    content = <p>{error}</p>;
  }
  if (isLoading) {
    content = <p>Loading...</p>;
  }

  return (
    <React.Fragment>
      <section>
        <AddMovie onAddMovie={addMovieHandler} />
      </section>
      <section>
        <button onClick={fetchMoviesHandler}>Fetch Movies</button>
      </section>
      <section>{content}</section>
    </React.Fragment>
  );
}

export default App;
