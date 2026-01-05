import { getData, getDate, getDataBefore, setData } from "./js/storage.js";
import { CreateItem, ProgressCount, DateCheck, DataPrevious } from "./js/render.js";
import { initEvents } from "./js/event.js";
const dateLocal = getDate();
const dataLocal = getData();
const dataBefore = getDataBefore();

DateCheck(dateLocal, dataLocal);
CreateItem(dataLocal);
ProgressCount(dataLocal);
DataPrevious(dataBefore);
initEvents();
