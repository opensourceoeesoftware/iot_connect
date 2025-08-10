import {setLight} from './fetch_calls.js'
async function set_light() {
    document.getElementById('loading').classList.remove('d-none')
    var r1 = document.getElementById('r1').value
    var g1 = document.getElementById('g1').value
    var b1 = document.getElementById('b1').value
    var s1 = document.getElementById('s1').value
    var f1 = document.getElementById('f1').value
    var s2 = document.getElementById('s2').value
    var f2 = document.getElementById('f2').value
 
    

    var result = await setLight(r1,g1,b1,s1,f1,s2,f2)
    
    if(result) {
        document.getElementById('image_light').src = '../../../media/test_light.jpg?' + new Date().getTime();
        document.getElementById('loading').classList.add('d-none')

    }
    else {
       
        document.getElementById('loading').classList.add('d-none')
        $(document).Toasts('create', {
            class: 'bg-danger',
            title: 'Light not changed',
            subtitle: '',
            body: 'A problem happened while changing the lights',
            // autohide: true,
            // delay: 1500,
          })
    }
}


document.getElementById('light_button').onclick = set_light
