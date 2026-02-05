const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiMmQ0N2Y2OWU4ZTFmZjViODNhNDY1MTM4ZTYyMzA3NSIsIm5iZiI6MTc2OTY3MDEwNC4xNzI5OTk5LCJzdWIiOiI2OTdiMDVkOGI1MzhkYzVkZjJjMjE2ZDMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.arXHYOOi8_7zJha2lDLKMWkwBKd4ue1iukVhxs2tDu8'
  }
};



fetch('https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc', options)
  .then(res => res.json())
  .then(res => console.log(res))
  .catch(err => console.error(err));

  const filter=[
    {title:"All"},
    {title:"Movies"},
    {title:"TV Shows"},
    {title:"2026"},
    {title:"Action"}
  ];
  const filterList=document.getElementById("filter");
  filterList.innerHTML=filter.map((f)=>{
    return `
     <li class=" text-xl text-center  rounded-xl border hover:bg-blue-400 px-2 py-1 ">${f.title}</li>
    `;
  })
  .join("");

  
const grid=document.getElementById("grid_movies");
function getMovies(page){
  grid.innerHTML="";
  fetch(`https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=${page}&sort_by=popularity.desc`, options)
  .then(res => res.json())
  .then(res =>{
  console.log(res);

  res.results.forEach((m)=>{
  grid.innerHTML+=`
       <div class="  h-[65vh] border-1 to-blue-500 rounded-md hover:translate-y-0.5 overflow-hidden">
                    <img class="h-75 w-100 rounded-md"  src="https://image.tmdb.org/t/p/w500//${m.backdrop_path}">

                    <h1 class="text-2xl font-semibold ml-5 mt-2 line-clamp-1">${m.title}</h1>

                    <div class="flex items-center ml-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 64 64"><path fill="#edc26e" d="m61.13 23.718l-22.65-.105L31.583.692l-6.898 22.921l-22.651.105L20.423 38.35l-9.297 24.96l20.457-15.86L52.05 63.31l-9.308-24.96z"/><path fill="#faec78" d="M53.09 26.904L38.48 24.22l-6.897-12.27l-6.898 12.27l-14.08 2.84l9.814 11.891l-2.572 15.85l13.732-6.751l14.11 6.903l-2.955-16z"/> </svg>
                        <p>${m.vote_average}</p>
                    </div>

                    <div >
                        <p class="line-clamp-2">${m.overview}</p>
                    </div>

                    <div class="flex items-center justify-center gap-5 mt-2">
                        <button class="bg-blue-600 w-25 h-10 rounded-md text-lg">Wacth</button>
                        <button class="bg-red-500 w-25 h-10 rounded-md text-lg">Save</button>
                    </div>
                </div>

    `;
  });
   
  
})
.catch(err=>console.error(err));
}

let page=1;
getMovies(page);
document.getElementById("page").innerText=page;
document.getElementById("next-page").addEventListener("click",function(){
  page++;
  getMovies(page)
})
document.getElementById("Previous").addEventListener("click",function(){
  page--;
  if(page>=1){
    console.log(page);
    getMovies(page);
    document.getElementById("page").textContent=page;
    
  }else{
    page=1;
    console.log(page);
    document.getElementById("page").textContent=page;
    
  }
})
