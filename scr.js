 
 let p = document.getElementById('s1')
 var x=0,y=0,l

 window.addEventListener("keydown",(event)=>{
    var tecla = event.keyCode
    l = 10
    //alert(tecla)
    if(tecla == "39"){
      x=x+l
      p.style.left= x+"px"
    
    }if(tecla == "37"){
      x=x-l
      p.style.left= x+"px"
    }
   if(tecla == "38"){
      y=y+l
      p.style.bottom= y+"px"
    }if(tecla == "40"){
      y=y-l
      p.style.bottom= y+"px"
    }

 
 })