
import {populate_data_grap_export} from './save_form.js'
import {filterTests} from './fetch_calls.js'

$('.select2').select2()
$('.select2bs4').select2({
theme: 'bootstrap4'
})
populate_data_grap_export('graph1_line_select','graph1_product_select')
$('#time_selector').daterangepicker({
    timePicker: true,
    timePickerIncrement: 30,
    locale: {
      format: 'MM/DD/YYYY hh:mm A'
    },
    startDate: moment().subtract(30, 'days'),
    endDate: moment(),
  })
document.getElementById('all_data_selector').onclick = (e)=>{
    if(e.target.checked) {
        document.getElementById('graph1_line_select').disabled = true
        document.getElementById('graph1_product_select').disabled = true
        document.getElementById('graph1_region_select').disabled = true
    }
    else {
        document.getElementById('graph1_line_select').disabled = false
        document.getElementById('graph1_product_select').disabled = false
        document.getElementById('graph1_region_select').disabled = false
    }
}
async function get_csv() {

    var url = 'data_csv/?all='+document.getElementById('all_data_selector').checked 
    url = url + '&line=' + document.getElementById('graph1_line_select').value
    url = url + '&product=' + document.getElementById('graph1_product_select').value
    url = url + '&region='

    var drp = $('#time_selector').data('daterangepicker');
    var from = drp.startDate.format('YYYY-M-D HH:mm')
    var to = drp.endDate.format('YYYY-M-D HH:mm')
    url = url + '&from=' + from
    url = url + '&to=' + to
    try {
        var res = await fetch(url)
        if (res.status == 200) {

            $(document).Toasts('create', {
                class: 'bg-success',
                title: 'Data export',
                subtitle: '',
                body: 'Data exported',
                autohide: true,
                delay: 1500,
              })
		res.blob().then(blob => {
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = 'dataexport.xlsx';
            link.click();
        })
        .catch(console.error);
        }
        else  {
            $(document).Toasts('create', {
                class: 'bg-danger',
                title: 'Server error',
                subtitle: '',
                body: 'A problem happened while exporting data',
                autohide: true,
                delay: 1500,
              })
        }
    } catch (error) {
        $(document).Toasts('create', {
            class: 'bg-danger',
            title: 'Server error',
            subtitle: '',
            body: 'A problem happened while exporting data',
            // autohide: true,
            // delay: 1500,
          })
    }
}
document.getElementById('export_button').onclick = (e)=>{
    get_csv()
}

