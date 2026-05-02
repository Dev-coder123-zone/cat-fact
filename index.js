let container=document.querySelector(".container")
async function getData(){
   let data= await fetch(" https://api.thecatapi.com/v1/images/search?limit=10");
   let alldata=await data.json();
   alldata.forEach((elem)=>{
   let img= document.createElement('img')
      img.src=elem.url
      img.style.width='200px'
  container.appendChild(img)
   
   })
}
getData()



