import {getLines,getProducts,postData,getregions} from './fetch_calls.js'

export class SaveForm {
    constructor() {
        this.update = this.update.bind(this)
        this.save_form = this.save_form.bind(this)
        this.data = {
            'production_id':'',
            'line':'',
            'product':'',
            'region':'',
            'data':'',
	    'note':''

        }
this.line_select = document.getElementById('lines_list')
this.product_select = document.getElementById('products_list')
this.region_select = document.getElementById('regions_list')
this.save_button = document.getElementById('send_test')
this.production_id = document.getElementById('production_id')
this.note=document.getElementById('test_note')
this.save_button.onclick = this.save_form
    }

    update(data) {
        this.data['data'] = data
    }

    save_form() {
        this.data['product'] = this.product_select.value
        this.data['line'] = this.line_select.value
        this.data['production_id'] = this.production_id.value
        this.data['region'] = this.region_select.value
	this.data['note']=this.note.value
    
       
        var response = postData('/users/',this.data).then(response =>{
            if(response.status ==201) {
                this.hide()
                
                $(document).Toasts('create', {
                    class: 'bg-success',
                    title: 'Test saved',
                    subtitle: '',
                    body: 'The test is successfully saved',
                    // autohide: true,
                    // delay: 1500,
                  })
                       
              }
            else {
                this.hide()
                
                $(document).Toasts('create', {
                    class: 'bg-danger',
                    title: 'Test not saved',
                    subtitle: '',
                    body: 'A problem happened while saving the test',
                    // autohide: true,
                    // delay: 1500,
                  })
            }
        })
    }
    show() {
        $('#modal-save').modal('show')
    }

    hide() {
        $('#modal-save').modal('hide')
    }
}

export async function populate_data() {
    var selected_product = localStorage.getItem('selected_product')
    var selected_line = localStorage.getItem('selected_line')
    var selected_region = localStorage.getItem('selected_region')
    
    var lines = await getLines()
  
    var products = await getProducts()
    var regions = await getregions()
    
    if (lines) {
        var line_select = document.getElementById('lines_list')
        if(selected_line===null)
        selected_line=lines[0].id
        localStorage.setItem('selected_line',selected_line)
        lines.forEach(element => {
        var option =document.createElement('option')
        option.value = element['id']
        option.innerText = element['line_name']  
        if(element['id'] == selected_line)
        option.selected = true
        line_select.appendChild(option)  
        });
    }
    if (regions) {
        var region_select = document.getElementById('regions_list')
        if(selected_region===null)
        selected_region=regions[0].id
        localStorage.setItem('selected_region',selected_region)
        regions.forEach(element => {
        var option =document.createElement('option')
        option.value = element['id']
        option.innerText = element['region_name']  
        if(element['id'] == selected_region)
        option.selected = true
        region_select.appendChild(option)  
        });
    }
    if (products) {

        var product_select = document.getElementById('products_list')
        var product_selection = document.getElementById('products_list_select')
        if(selected_product===null)
        selected_product=products[0].id
        localStorage.setItem('selected_product',selected_product)
        products.forEach(element => {
        var option =document.createElement('option')
        option.value = element['id']
        option.innerText = element['product_name']
        
        if(element['id']==selected_product)
        option.selected = true
        
        var option2 =document.createElement('option')
        option2.value = element['id']
        option2.innerText = element['product_name'] 
        if(element['id']==selected_product)
        option2.selected = true 
        product_select.appendChild(option)  
        product_selection.appendChild(option2)  
        });
    }
}

export async function populate_data_graph(line_select,product_select,region_select) {
    var selected_product = localStorage.getItem('selected_product')
    var selected_line = localStorage.getItem('selected_line')
    var selected_region = localStorage.getItem('selected_region')
    
    var lines = await getLines()
  
    var products = await getProducts()
    var regions = await getregions()
    var one_is_selected = false
    if (lines) {
        var line_select = document.getElementById(line_select)
    
        lines.forEach(element => {
        var option =document.createElement('option')
        option.value = element['id']
        option.innerText = element['line_name']  
        if(element['id'] == selected_line) {

            option.selected = true
            one_is_selected = true
          
        }
        line_select.appendChild(option)  
        });
    }
    if (regions) {
        var region_select = document.getElementById(region_select)
    
        regions.forEach(element => {
        var option =document.createElement('option')
        option.value = element['id']
        option.innerText = element['region_name']  
        if(element['id'] == selected_region)
        option.selected = true
        region_select.appendChild(option)  
        });
    }
    if (products) {

        var product_select = document.getElementById(product_select)
        products.forEach(element => {
        var option =document.createElement('option')
        option.value = element['id']
        option.innerText = element['product_name']
        
        if(element['id']==selected_product)
        option.selected = true
        
        var option2 =document.createElement('option')
        option2.value = element['id']
        option2.innerText = element['product_name'] 
        if(element['id']==selected_product)
        option2.selected = true 
        product_select.appendChild(option)  
        });
    }
}
export async function populate_data_grap_export(line_select,product_select) {
    var selected_product = localStorage.getItem('selected_product')
    var selected_line = localStorage.getItem('selected_line')
    var selected_region = localStorage.getItem('selected_region')
    
    var lines = await getLines()
  
    var products = await getProducts()
    
    var one_is_selected = false
    if (lines) {
        var line_select = document.getElementById(line_select)
    
        lines.forEach(element => {
        var option =document.createElement('option')
        option.value = element['id']
        option.innerText = element['line_name']  
        if(element['id'] == selected_line) {

            option.selected = true
            one_is_selected = true
            
        }
        line_select.appendChild(option)  
        });
    }
    
    if (products) {

        var product_select = document.getElementById(product_select)
        products.forEach(element => {
        var option =document.createElement('option')
        option.value = element['id']
        option.innerText = element['product_name']
        
        if(element['id']==selected_product)
        option.selected = true
        
        var option2 =document.createElement('option')
        option2.value = element['id']
        option2.innerText = element['product_name'] 
        if(element['id']==selected_product)
        option2.selected = true 
        product_select.appendChild(option)  
        });
    }
}
