

 export class product{
    constructor (){
          document.querySelectorAll(" li .nav-link").forEach(link=>{
        link.addEventListener('click',()=>{
            this.changActiveLink(link)
            const id=link.dataset.category
            console.log(id);
            this.getProduct(id)
        })
      })   
   
    
   

    this.getProduct(4)
    
      
    }
    changActiveLink(link){
      document.querySelector(".nav-item .active-link").classList.remove('active-link')
      link.classList.add('active-link')
    }

 async getProduct(idLink){
    const api=await fetch(`https://api.escuelajs.co/api/v1/categories/${idLink}/products`)
    let apiData= await api.json()
    // console.log(apiData);
    this.displyProduct(apiData)
    return apiData
    
  }
  displyProduct(data){

       let output=``
    for (let i=0;i<data.length;i++){
     
       output +=`
      
      <div class="col-lg-3 col-md-6 d-flex justify-content-center ">
         <div class="card  p-2 ">
         <div id='images'>
             <img  class="card-img-top rounded-3" src="${data[i].images}" alt="...">
          </div> 
             <h3 class="card-title fs-5">$${data[i].price}</h3>
             <h3 class="card-title">${data[i].title}</h3>
             <p class="card-text">${data[i].description.split(" ",7)}</p>
             <button class="btn py-2 px-5 rounded-5 shadow-lg  align-self-center rose">delet</button>
         </div>
       </div>
     `
    }
      
document.getElementById('row').innerHTML=output
document.getElementById('images').innerHTML=

}


}
const produc=new product



  // <img src="images/profile-2.jpg" class='rounded-3' alt="">
    // 
     
     