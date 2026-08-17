const TaskTitle = document.querySelector(".TaskTitle")
const addBtn = document.querySelector(".addBtn")
const Search = document.querySelector(".Search")
const Container = document.querySelector(".Container")
const ImageInp = document.querySelector(".ImageInp")

let MoviesA = [];

const getMovies = async () =>{
    const myAPIkey = "18e2d131";
    const respone = await fetch(`https://www.omdbapi.com/?s=batman&apikey=${myAPIkey}`)
    const data = await respone.json();
    MoviesA = data.Search;
    renderMovies(MoviesA)
}

const renderMovies = (p) =>{
Container.innerHTML = "";

if(p.length === 0) {
    Container.innerHTML = `<p>Wee cant Find</p>`
     return;
}

p.forEach((v,index)=>{
   const card = document.createElement("div")
   card.classList.add("card-style")
   card.innerHTML = `<h1>${v.Title}</h1> <img src="${v.Poster}"width="200px" >`
    
   const deletebtn = document.createElement("button")
   deletebtn.textContent = "delete";
   
   deletebtn.addEventListener("click" , ()=>{
    
       MoviesA.splice(index,1)
       renderMovies(MoviesA)
   })
    card.appendChild(deletebtn)
    Container.appendChild(card);
})
}

Search.addEventListener("input", (e)=>{
    const text =  e.target.value.toLowerCase();
   

    const filtered = MoviesA.filter((p) =>{
        return p.Title.toLowerCase().includes(text);
    })
    renderMovies(filtered)
})

addBtn.addEventListener("click" ,()=>{
      const titleValue = TaskTitle.value.trim();
 const file = ImageInp.files[0];

      if(titleValue === "" || !file) {
        alert("Pakilagay ang Title AT pumili ng Picture file!") 
        return;
    }



      const newtask = {
        Title : titleValue,
        Poster : URL.createObjectURL(file)
      }
      MoviesA.unshift(newtask);
      renderMovies(MoviesA);

       TaskTitle.value = ""
       ImageInp.value = "";
})


getMovies();