import {getId,setId,getData,setData,} from "./storage.js";
import { CreateItem,ProgressCount } from "./render.js";
import { BtnCancel, BtnModal, BtnSubmit, List, Modal,NewItem } from "./dom.js";


export function initEvents(){
  BtnModal,
  BtnSubmit,
  BtnCancel,
  Modal,
  List
}

  BtnModal.addEventListener("click",()=>{
    modal.style.display ="flex";
    return;
  })
 

  BtnSubmit.addEventListener("click",()=>{ 
    if(NewItem.value === ""){
      alert("Escreva o nome do novo Item");
      return;
    }
    var array = getData();
    
    const hoje = new Date();
    const dataFormatada = hoje.toLocaleDateString('pt-BR');
    const textInput = NewItem.value ;
    let id = getId();
    let NewId = id + 1;

    setId(NewId);
    const obj = {
      id:NewId,
      text:textInput,
      completed:false,
    }
    if(array === null){
      let arry = [obj];
      setData(arry);
    }
    else{
      array.push(obj);
      setData(array);
    }
    const dataReplace = getData();
    List.innerHTML = "";
    CreateItem(dataReplace);
    ProgressCount(dataReplace);
    modal.style.display ="none";
    NewItem.value = '';
   

  })
  
  Modal.addEventListener("click",(e)=>{
    if(e.target.classList.contains("modal")){
      modal.style.display ="none";
    }
    else if(e.target.classList.contains("btn-cancel")){
      modal.style.display ="none";
    }
  })

  List.addEventListener("click", (e)=>{
    const item = e.target.closest(".item");
    let data = getData();
    
    var id = item.dataset.id;
    if(e.target.classList.contains("btn-delete")){
     data.forEach(e =>{
      data = data.filter(el => el.id != id);
     })
    }
    else{
      data.forEach(e => {
        if(e.id == id){
         if(e.completed == false){
           e.completed = true;
         }
         else{
           e.completed = false;
         }
        }
       })
    }
    setData(data);
    List.innerHTML = "";
    CreateItem(data);
    ProgressCount(data);
   
  })
  
  