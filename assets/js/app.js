const cl = console.log;

const setRating = (rating) =>{
	if(rating >= 7){
		return 'badge-success'
	}else if(rating >= 5 && rating < 7){
		return 'badge-warning'
	}else{
		return 'badge-danger'
	}
} 

let result = '';

movieArray.forEach (movie => {
	result += `<div class="col-md-4">
					<div class="card mb-4">
						<figure class="movieCard mb-0">
							<img src="${movie.backdrop_path || movie.poster_path}" title="${movie.title || movie.original_title}" alt="${movie.title || movie.original_title}">
							<figcaption>
								<div class="titleInfo">
									<div class="row">
										<div class="col-10">
											<h2>${movie.title || movie.original_title}</h2>
										</div>
										<div class="col-2">
											<h3><span class="badge ${setRating(movie.vote_average)}">${movie.vote_average}</span></h3>
										</div>
									</div>
								</div>
								<div class="overview">
									<h5>${movie.title || movie.original_title}</h5>
									<p>${movie.overview}</p>
								</div>
							</figcaption>
						</figure>
					</div>
				</div>`
})
const movieContainer = document.getElementById('movieContainer').innerHTML = result;