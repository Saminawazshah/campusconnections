// Type each university name between the quotes; it then shows under its logo and can be searched.
const UNI_NAMES={
  "uk/1": "",
  "uk/2": "",
  "uk/3": "",
  "uk/4": "",
  "uk/5": "",
  "uk/8": "",
  "uk/9": "",
  "uk/10": "",
  "uk/11": "",
  "uk/12": "",
  "uk/13": "",
  "uk/15": "",
  "uk/16": "",
  "uk/18": "",
  "uk/19": "",
  "uk/20": "",
  "uk/21": "",
  "uk/22": "",
  "uk/23": "",
  "uk/25": "",
  "uk/26": "",
  "uk/27": "",
  "uk/28": "",
  "uk/29": "",
  "uk/31": "",
  "uk/32": "",
  "uk/33": "",
  "uk/34": "",
  "usa/1": "",
  "usa/2": "",
  "usa/3": "",
  "usa/4": "",
  "usa/5": "",
  "usa/6": "",
  "usa/7": "",
  "usa/8": "",
  "usa/9": "",
  "usa/10": "",
  "usa/11": "",
  "usa/12": "",
  "usa/13": "",
  "usa/14": "",
  "usa/15": "",
  "usa/16": "",
  "usa/17": "",
  "usa/18": "",
  "usa/19": "",
  "usa/20": "",
  "usa/22": "",
  "usa/23": "",
  "usa/24": "",
  "usa/25": "",
};
document.querySelectorAll("figure[data-u]").forEach(f=>{
  const name=UNI_NAMES[f.dataset.u];
  if(name){f.querySelector("figcaption").textContent=name;f.querySelector("img").alt=name;}
});
const uniSearch=document.getElementById("uni-search");
if(uniSearch) uniSearch.addEventListener("input",()=>{
  const q=uniSearch.value.trim().toLowerCase();
  document.querySelectorAll("figure[data-u]").forEach(f=>f.hidden=!f.textContent.toLowerCase().includes(q));
});
