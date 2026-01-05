import { List, Progress, ProgressP, infoAmount, infoText } from "./dom.js";
import { setDataBefore,setDate,setData } from "./storage.js";

export function CreateItem(element){
    element.forEach(element => {
    const Element = document.createElement("li");
    const divItemLeft = document.createElement("div");
    const divIcon = document.createElement("div");
    const ItemValue = document.createElement("p");
    const BtnDelete = document.createElement("button");
    Element.classList.add("item");
    Element.dataset.id = element.id;
    divItemLeft.classList.add("item-left");
   
    ItemValue.classList.add("text");
    BtnDelete.classList.add("btn-delete");
    if(element.completed === true){
      divIcon.classList.add("active");
    }
    else{
      divIcon.classList.add("icon");
    }

    ItemValue.textContent = element.text;
    BtnDelete.textContent = "Delete";

    List.append(Element);
    Element.append(divItemLeft);
    Element.appendChild(BtnDelete);

    divItemLeft.append(divIcon);
    divItemLeft.appendChild(ItemValue);
   });
 }
 export function ProgressCount(tasks){
  const total = tasks.length;
  var completed = 0;
  if (total === 0) {
    Progress.style.width = "0%";
    ProgressP.textContent = "0 de 0 concluídas";
    return;
  }
 
  tasks.forEach(task => {
    if (task.completed) completed++;
  });
  const width = Math.round((completed / total) * 100);
  Progress.style.width = `${width}%`;
  ProgressP.textContent = `${completed} de ${total} concluídas`;
 }
 export function DateCheck(date, data) {
   const hoje = new Date().toLocaleDateString("pt-BR");
 
   if (!date) {
     setDate(hoje);
     return;
   }
 
   if (date === hoje) return;
 
   const total = data.length;
   const completed = data.filter(t => t.completed).length;
 
   const resumo = {
     date: date,
     total: total,
     completed: completed
   };
 
   setDataBefore(resumo);
   data.forEach(element => {
    element.completed = false;
   })
   setData(data);
   setDate(hoje);
 }

 export function DataPrevious(data){
  if(!data) return;

  const total = data.total;
  const completed = data.completed;
  
  infoText.textContent = data.date;
  infoAmount.textContent = `${completed}/${total}`;

  infoAmount.style.display = "flex";
 }
 