import {getUsers,postData,getTest} from './fetch_calls.js';
import {Results} from './results.js'
import {populate_data} from './save_form.js'
populate_data()

$('.select2').select2()
$('.select2bs4').select2({
    theme: 'bootstrap4'
  })
// $('#modal-save').modal('show')
var results = new Results()
$('#products_list_select').on('select2:select', function (e) {
    var data = e.params.data;
    
$('#products_list').val(data.id);
$('#products_list').trigger('change');
localStorage.setItem('selected_product',data.id)
});
$('#lines_list').on('select2:select', function (e) {
    var data = e.params.data;

localStorage.setItem('selected_line',data.id)
});
$('#regions_list').on('select2:select', function (e) {
    var data = e.params.data;

localStorage.setItem('selected_region',data.id)
});
    document.getElementById('new_test').onclick = async ()=> {
        $('#modal-product-select').modal('show')
        // $('#modal-waiting').modal('show')
        // var x = await getUsers()

        // $('#modal-waiting').modal('hide')
        // if(x) {
        //     results.update(x)
        //     $('#modal-result').modal('show')
        // }
        // else {
        //     $('#modal-error').modal('show')
        // }
    }
    document.getElementById('start_test').onclick = async ()=> {
        var selected_product = localStorage.getItem('selected_product')
        var marker = document.getElementById('white_marker_id').checked
        $('#modal-waiting').modal('show')
        $('#modal-product-select').modal('hide')
        var x = await getTest(selected_product,marker)
        
        $('#modal-waiting').modal('hide')
        $('#modal-waiting').modal('hide')
        if(x) {
            results.update(x)
            $('#modal-result').modal('show')
            $('#modal-waiting').modal('hide')
        }
        else {
            $('#modal-error').modal('show')
            $('#modal-waiting').modal('hide')
        }
    }

    document.getElementById("white_marker_id").onclick = toggle_markers


    document.getElementById("black_marker_id").onclick = toggle_markers2
  
function toggle_markers() {
    document.getElementById("black_marker_id").checked = !document.getElementById("black_marker_id").checked
  
}
function toggle_markers2() {
    document.getElementById("white_marker_id").checked = !document.getElementById("white_marker_id").checked
    
}

