let contG=document.getElementById('contG');
let tdG=document.getElementById('tdG');
let tpG=document.getElementById('tpG');
let moy=document.getElementById('moy');
let contn=document.getElementById('contn');
let tdn=document.getElementById('tdn');
let contalg=document.getElementById('contalg');
let tdalg=document.getElementById('tdalg');
let contsm=document.getElementById('contsm');
let tdsm=document.getElementById('tdsm');
let contelec=document.getElementById('contelec');
let tdelec=document.getElementById('tdelec');
let contopen=document.getElementById('contopen');
let conten=document.getElementById('conten');
let moj=document.getElementById('moj');
let a,b,c,d,e,f,g,h,i,j,k,l,m,algo,sm,alg,analyse,elec,co;
function sete(){
   co=0;
   a=+contG.value*0.6;
   b=+tdG.value*0.2;
   c=+tpG.value*0.2;
   algo=(b+c+a)*5;
   if(algo>=10){
      co=co+7;
   }

   d=+contn.value*0.6;
   e=+tdn.value*0.4;
   analyse=(d+e)*4;
   if(analyse<=10){
      co=co+6;
   }
   f=+contsm.value*0.6;
   g=+tdsm.value*0.4;
   sm=(f+g)*3;
   if(sm<=10){
      co=co+5;
   }

   h=+contalg.value*0.6;
   i=+tdalg.value*0.4;
   alg=(h+i)*2;
    if(alg<=10){
      co=co+4;
   }


   j=+contelec.value*0.6;
   k=+tdelec.value*0.4;
   elec=(j+k)*2;
    if(elec<=10){
      co=co+4;
   }

   l=+conten.value;
    if(l<=10){
      co=co+2;
   }

   m=+contopen.value;
    if(m<=10){
      co=co+2;
   }
   moy.innerHTML=(algo+alg+sm+elec+l+m+analyse)/17;
   moj.innerHTML=co;
   if(((algo+alg+sm+elec+l+m+analyse)/17)>=10){
      mon.innerHTML='successful';
      moy.style.background='green';
   }else{
     mon.innerHTML='ajourné'; 
     moy.style.background='red'; 
   }
}
