import {setLight} from './fetch_calls.js'
async function calibration() {
    document.getElementById('loading').classList.remove('d-none')
   

    

    var result = await fetch('/calibrate')

    
    if(result.status==200) {
        var data = await result.json()
      
        document.getElementById('expected_value').innerText = data['calibration_good_value']
        document.getElementById('found_value').innerText = parseInt(data['calib_area_mm2'])
        document.getElementById('results_row').classList.remove('d-none')
        if(data.calibration_result) {
            document.getElementById('error_picture').classList.add('d-none')
            document.getElementById('success_picture').classList.remove('d-none')
        }
        else {
            document.getElementById('error_picture').classList.remove('d-none')
            document.getElementById('success_picture').classList.add('d-none')
        }
        document.getElementById('image_light').src = '../../../media/calib.jpg?' + new Date().getTime();
        document.getElementById('loading').classList.add('d-none')

    }
    else {
        
        document.getElementById('loading').classList.add('d-none')

        $(document).Toasts('create', {
            class: 'bg-danger',
            title: 'Calibration',
            subtitle: '',
            body: 'A problem happened while calibration',
            // autohide: true,
            // delay: 1500,
          })
    }
}


document.getElementById('light_button').onclick = calibration