
const prompt = require('prompt-sync')();

// Taxis
Taxis = [
{ id: 1, position: 5, available: true, timeRemaining: 0, totalRides:
0 },
{ id: 2, position: 12, available: true, timeRemaining: 0,
totalRides: 0 },
{ id: 3, position: 20, available: true, timeRemaining: 0,
totalRides: 0 }
]
// Demandes
Requests = []
// waiting list
waitingList=[]
// Ask user how many requests
let n = Number(prompt("Combien de demandes voulez-vous entrer? "));

for (let i = 0; i < n; i++) {
  console.log(`\nDemande ${i + 1}:`);
   let position = Number(prompt("Position de la demande: "));
  let duration = Number(prompt("Durée du trajet: ")); // optional
  let times = Number(prompt("time de trajet: "))
  let id= Requests.length+1
  Requests.push({ id, position, duration,times });
}

// find the nearest taxi and nearest distance
function FindNearestTaxi(Taxis,RequestPosition){
    let nearTaxi
    let  nearDistance =Infinity
    for(let i=0;i<Taxis.length;i++){
      if(Taxis[i].available){
        const desitanceCurrent =Math.abs(RequestPosition -Taxis[i].position)
        if(desitanceCurrent < nearDistance){
            nearDistance = desitanceCurrent
            nearTaxi = Taxis[i]
        }
      }  
    }
     return nearTaxi
 
}
assigned(Taxis,Requests)
// assign a taxi to request
function assigned(taxis,requests){
    let currentMinut =0
    
for(let req of requests){
 const chosenTaxi=  FindNearestTaxi(taxis,req.position)
 if(chosenTaxi){
    console.log(`Request of ${req.id} assigned to Taxi ${chosenTaxi.id}`)
   starteRide(chosenTaxi,req)
 }else{
    console.log(`no taxi available at the moment,domande${req.id} added to waitnig list`)
    waitingList.push(req)
 }
}


    // 3️⃣ Try assigning waiting list requests
  for (let i = 0; i < waitingList.length; i++) {
    const req = waitingList[i];
    const taxi = FindNearestTaxi(Taxis, req.position);
    if (taxi) {
      starteRide(taxi, req);
      waitingList.splice(i, 1);
      i--; // adjust index after removal
    }
}
}


// accepting the Ride

function starteRide(taxi,request){
    console.log(`Taxi ${taxi.id} accepted request ${request.id}`);
    taxi.available=false
    taxi.timeRemaining=request.duration
  
           for(let minute=1;minute<=request.duration;minute++){
            taxi.timeRemaining--
            console.log(`Minute ${minute}: Taxi ${taxi.id} is driving... (${taxi.timeRemaining} min left)`);
           }
          
}


// finishing the Ride and the taxi becomes free and ready to the next client
function finishRide(taxi,request){
if(taxi.timeRemaining<=0){
    taxi.available= true
    taxi.position= request.position
    taxi.totalRides++
     console.log(`Taxi ${taxi.id} finished request ${request.id} and is now available at position ${taxi.position}`);
}
}
  

starteRide(Taxis[0],Requests[0])

finishRide(Taxis,Requests)


