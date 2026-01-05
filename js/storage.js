export function setId(id){
    localStorage.setItem("IdLast",JSON.stringify(id));
}
export function getId(){
    return JSON.parse(localStorage.getItem("IdLast")) || 0;
}

export function setData(task){
    localStorage.setItem("data",JSON.stringify(task));
}
export function getData(){
    return JSON.parse(localStorage.getItem("data"))|| [];
}

export function setDate(date){
    localStorage.setItem("date",JSON.stringify(date));
}
export function getDate(){
    return JSON.parse(localStorage.getItem("date")) || null;
}

export function setDataBefore(data){
    localStorage.setItem("databefore",JSON.stringify(data));
}
export function getDataBefore(){
    return JSON.parse(localStorage.getItem("databefore")) || null;
}

