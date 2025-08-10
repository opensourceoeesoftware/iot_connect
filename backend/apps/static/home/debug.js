import {getProducts} from './fetch_calls.js'
$('.select2').select2()
$('.select2bs4').select2({
    theme: 'bootstrap4'
  })
  $('#products_list_select').on('select2:select', function (e) {
    var data = e.params.data;
localStorage.setItem('selected_product',data.id)
});
// 'imgCalibrationFinal': img2,
//  'imgThicknessFinal': imgContours3,
//  'imgCellSizeFinal': imgContours4,

//  'imgMedianBlur_calib': img2,
//   'imgGray_calib': img2,
//    'imgBlur_calib': img2,
//   'imgCanny_calib': img2,
//   'imgDial_calib': img2,
//   'imgThre_calib': img2,
//'imgMedianBlur_thick': imgMedianBlur_thick,
//   'imgGray_thick': imgGray_thick,
//  'imgBlur_thick': imgBlur_thick,
//   'imgCanny_thick': imgCanny_thick,
//    imgDial_thick': imgDial_thick,
//      'imgThre_thick': imgThre_thick,

var list_of_pictures = ['imgCellSizeFinal','image_to_canny_cell',
'imgBlur_cell','imgCanny_cell','imgDial_cell',
'imgGray_cell','imgMedianBlur_cell','imgThre_cell',
'imgCalibrationFinal','imgThicknessFinal','imgCellSizeFinal',
'imgMedianBlur_calib','imgGray_calib','imgBlur_calib',
'imgCanny_calib','imgDial_calib',
'imgThre_calib','imgMedianBlur_thick','imgGray_thick'
,'imgBlur_thick','imgCanny_thick',
'imgDial_thick','imgThre_thick']
var selected_product = localStorage.getItem('selected_product')
var products = await getProducts()
if (products) {


    var product_selection = document.getElementById('products_list_select')
    products.forEach(element => {
   
    var option2 =document.createElement('option')
    option2.value = element['id']
    option2.innerText = element['product_name'] 
    if(element['id']==selected_product)
    option2.selected = true 
    
    product_selection.appendChild(option2)  
    });
}
async function start_debug() {
    var elements = document.querySelectorAll('.overlay');
for(var i = 0; i < elements.length; i++){
   
    elements[i].classList.remove('d-none')
}
var product_id = document.getElementById('products_list_select').value
    var res = await fetch('/users/?debug=debug&id=' + product_id)
    if (res.status == 200) {
        list_of_pictures.forEach(img => {
            
            document.getElementById(img).src = `../../../media/${img}.jpg?` + new Date().getTime();
        }
        );
    }
    
    for(var i = 0; i < elements.length; i++){
   
        elements[i].classList.add('d-none')
    }
}

document.getElementById('start_debug_button').addEventListener('click', start_debug )

