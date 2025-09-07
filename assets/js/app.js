  let cl= console.log;

const loader = document.getElementById('loader');
const blogForm = document.getElementById('blogForm');
const tilteControl = document.getElementById('tilte');
const contentControl = document.getElementById('content');
const blogContainer = document.getElementById('blogContainer');


const blogArr=[
  {
    title:'HTML5',
    content:'HTML5 dolor sit, amet consectetur adipisicing elit. Error, suscipit ipsam. Voluptas ratione ipsum dolor eum reiciendis deserunt, voluptatibus sequi numquam voluptates, eveniet ullam quisquam, atque aliquid provident tempora. Totam.HTML5 dolor sit, amet consectetur adipisicing elit. Error, suscipit ipsam. Voluptas ratione ipsum dolor eum reiciendis deserunt, voluptatibus sequi numquam voluptates, eveniet ullam quisquam, atque aliquid provident tempora. Totam.'
  },
    {
    title:'CSS3',
    content:'CSS3 dolor sit, amet consectetur adipisicing elit. Error, suscipit ipsam. Voluptas ratione ipsum dolor eum reiciendis deserunt, voluptatibus sequi numquam voluptates, eveniet ullam quisquam, atque aliquid provident tempora. Totam.'
  }
]
  
const snackbar =( masg , icon)=>{
  swal.fire(
    {
      title:masg,
      icon:icon,
      timer:1500 
    }
  )

}

const templating = arr=>{
  let result=``

  arr.forEach(blog => {
    result+=`  <div class="col-md-4 mb-4">
                <div class="card text-white bg-dark">
                    <div class="card-header">
                        <h3 class="m-0">${blog.title}</h3>
                    </div>
                    <div class="card-body">
                        <p class="m-0">
                           ${blog.content}
                        </p>
                    </div>
                    <div class="card-footer d-flex justify-content-between ">
                        <button type="button" class="btn btn-outline-success btn-sm">Edit</button>
                        <button type="button" class="btn btn-outline-danger btn-sm">Remove</button>
                    </div>
                </div>
            </div> ` 

 });

     blogContainer.innerHTML = result;
}



const onAddBlog=async(eve)=>{
    eve.preventDefault();
     
    let blogObj={
      title:tilteControl.value,
      content:contentControl.value
    }
     blogForm.reset()
    cl(blogObj);
    loader.classList.remove('d-none');
    try{
      res = await createBlog(blogObj)
      cl(res)
      res = await fetchData()
    
      templating(res)
    }catch(err){
      snackbar(err)
    }finally{
      loader.classList.add('d-none')
    }
      
}



const createBlog=(data)=>{
   return new Promise((resolve, reject)=>{
      setTimeout(()=>{
         let err= Math.random() >= .3 ? false : true;
         if(!err){
          blogArr.unshift(data)
          resolve('Blog created successfully!!!')
         }else{
          reject('Something went wrong while creating data')
         }
      },2000)
   })
}

const fetchData= ()=>{
  return new Promise((resolve, reject)=>{
     setTimeout(()=>{
         let err= Math.random() >= .3 ? false : true;
         if(!err){
          let data = blogArr;
          resolve(data)
         }else{
          reject('Something went wrong while fetching data')
         }
      },800)
  })
}




blogForm.addEventListener('submit', onAddBlog)

