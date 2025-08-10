


document.getElementById('light_button').onclick = update
function update() {
document.getElementById('spinning').classList.remove('d-none')
document.getElementById('event_name').innerText = 'Starting updates ...'
var socket = new WebSocket('ws://'+window.location.hostname+':8080/');
  socket.onopen = function(e) {
var data = {token:document.getElementById('token_value').value}
 


    socket.send(JSON.stringify(data));
  };
 
  socket.onmessage = function(event) {
  
      var js_tree = JSON.parse(event.data);
     
	if(js_tree['warning'] != undefined) {
	document.getElementById('event_name').innerText = js_tree['warning']
	document.getElementById('charging_bar').classList.add('bg-danger')
	document.getElementById('charging_bar').style.width = '100%'
	document.getElementById('spinning').classList.add('d-none')
	return


}
document.getElementById('charging_bar').classList.remove('bg-danger')
document.getElementById('charging_bar').style.width = js_tree['percentage']+'%'
document.getElementById('event_name').innerText = js_tree['details']
if(js_tree['percentage']==100)
document.getElementById('spinning').classList.add('d-none')
     
  };
 
  socket.onclose = function(event) {
    if (event.wasClean) {
        console.log(`[close] Connection closed cleanly, code=${event.code} reason=${event.reason}`);
    } else {

      console.log('[close] Connection died');
    }
document.getElementById('spinning').classList.add('d-none')

  };
 
  socket.onerror = function(error) {
    console.log(`[error] ${error.message}`);
document.getElementById('event_name').innerText = 'Not able to connect to update service'
	document.getElementById('charging_bar').classList.add('bg-danger')
	document.getElementById('charging_bar').style.width = '100%'
document.getElementById('spinning').classList.add('d-none')

  };
}
