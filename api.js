
//  ajax
//  api
//  json
// sync
// assync

(function getdata() {


    var xhttp = new XMLHttpRequest;
    xhttp.onreadystatechange= function() {
        if(this.readyState ==4 && this.status ==200){

         var result =this.responseText ;
         var convert = JSON.parse(result);     // string to json
         var second = convert.recipes;
        //  console.log(convert);

mytext ="";
        
        for(i=0; i<second.length; i++){

var container = `


   <div class="col-md-4 text-center mb-4 ">

<img src="${second[i].image_url}" class= "img-fluid" style ="height:350px">
<h4>${second[i].title}</h4>
<h6>${second[i].publisher}</h6>

        </div>
`;
mytext= mytext+container;


        }


document.querySelector(".test").innerHTML = mytext;



        }

    }


    xhttp.open("GET","https://forkify-api.herokuapp.com/api/search?q=pizza",true);
        xhttp.send();
 })();