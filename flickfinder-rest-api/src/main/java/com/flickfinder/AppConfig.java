package com.flickfinder;

import com.flickfinder.controller.MovieController;
import com.flickfinder.controller.PersonController;
import com.flickfinder.dao.MovieDAO;
import com.flickfinder.dao.PersonDAO;

import io.javalin.Javalin;
import io.javalin.http.staticfiles.Location;

/**
 * This class is used to configure the Javalin web server.
 * It sets up the routes and the static files location.
 *
 */

public class AppConfig {

	/**
	 * Sets up the routes and the static files location.
	 * @param port The port that the server should run on.
	 * @return The Javalin object that represents the running server.
	 */
	public static Javalin startServer(int port) {
		// Set up controllers
		MovieDAO movieDao = new MovieDAO();
		MovieController movieController = new MovieController(movieDao);

		PersonDAO personDao = new PersonDAO();
		PersonController personController = new PersonController(personDao);

		return Javalin.create(config -> {
			config.staticFiles.add("/public", Location.CLASSPATH);

			config.routes.get("/movies/", movieController::getAllMovies);
			config.routes.get("/movies/{id}", movieController::getMovieById);
			config.routes.get("/movies/{id}/stars", movieController::getPeopleByMovieId);

			config.routes.get("/people/", personController::getAllPeople);
			config.routes.get("/people/{id}", personController::getPersonById);
			config.routes.get("/people/{id}/movies", personController::getMoviesStarringPerson);
		}).start(port);

	}

}
