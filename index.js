function digitialclock(){
 var time=new Date()
  var hours = time.getHours().toString().padStart(2,'0')
  var Minutes = time.getMinutes().toString().padStart(2,'0')
  var seconds=time.getSeconds().toString().padStart(2,'0')
  document.getElementById('clock').textContent = `${hours}:${Minutes}:${seconds}`
}
setInterval(digitialclock,1000)
digitialclock();

