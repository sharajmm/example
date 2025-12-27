function search(){
const q=document.getElementById('query').value.toLowerCase();
let res=data.find(d=>d.roll.toLowerCase()==q||d.name.toLowerCase()==q);
document.getElementById('result').innerText=res?
`Roll: ${res.roll}\nName: ${res.name}`:"No record found";
}
