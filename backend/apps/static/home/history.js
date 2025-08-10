import { getTests } from './fetch_calls.js'
function distribution(vect) {
   
    var min = 0.1 //vect[0];
    var max = 6.1 //vect[vect.length-1];
   
    var centil = 30;
    var interval = (max-min)/centil;
    var result = [];
    var cord = [];
    
    for(let k =0;k<centil;k++)
    {
      result[k] = 0;
      cord[k] = 0;
    }
    
    for(let j =0;j<centil;j++)
    {
      for(let i=0;i<vect.length;i++)
      {
        if ((vect[i] >= (min+(j*interval))) && (vect[i]<= (min+((j+1)*interval)))){
          result[j] = result[j]+1;
          cord[j] = ((min+(j*interval))+(min+((j+1)*interval)))/2;
          cord[j] = Math.round(cord[j] * 100) / 100
          // result.push[vect[i]]
        }
        
      }
    }
    var total = [result,cord]
   
    return total
  }


const selected_tests = new Map()

class graph_container{
    constructor(data_to,element) {
      
      this.myChart = new Chart(element, {
        type: 'bar',
        data: {
            labels: data_to.vect_cell_ord,
            datasets: [{
                label: '# of Cells',
                data: data_to.vect_cell_diam,
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                    'rgba(153, 102, 255, 0.2)',
                    'rgba(255, 159, 64, 0.2)',
'rgba(255, 99, 132, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                    'rgba(153, 102, 255, 0.2)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)',

                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                ],
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
    }
    
    get_element() {
      return this.myChart
    }
    
    
    
    }
class Results {
    constructor() {
  
      this.show = this.show.bind(this)
      this.hide = this.hide.bind(this)
      
      
      this.canevas = document.getElementById('result_graph1')
      this.chart = new graph_container({
        'vect_cell_ord':[],
        'vect_cell_diam': []
      },this.canevas).get_element()
      this.image = document.getElementById('result_img')
      this.thickness = document.getElementById('thickness')
      this.average_cell = document.getElementById('average_cell_size')
      this.max_cell = document.getElementById('max_cell_size')
      this.min_cell = document.getElementById('min_cell_size')
      this.deviation = document.getElementById('deviation')
      this.coefficient_of_variation = document.getElementById('coefficient_of_variation')
    this.cells_per_cm = document.getElementById('cells_per_cm')
    this.cells_per_cm2 = document.getElementById('cells_per_cm2')
    this.effectif_cells = document.getElementById('effectif_cells')
   this.note=document.getElementById('test_note') 
     
    }
  

  
  
  show() {
      $('#modal-result').modal('show')
  }
  hide() {
      $('#modal-result').modal('hide')
  }
  update(test) {
 
    this.test_results = test
  
    this.image.src = test.photo ///+ "&" + new Date().getTime();
  
    this.average_cell.innerText =  test.data.moy_diam.toFixed(2) + ' mm'
    this.max_cell.innerText = test.data.max_diam.toFixed(2) + ' mm'
    this.min_cell.innerText = test.data.min_diam.toFixed(2) + ' mm'
    this.deviation.innerText = test.data.ecartype.toFixed(2)
    this.coefficient_of_variation.innerText = test.data.coefficient_of_variation.toFixed(2)
  this.cells_per_cm.innerText = test.data.nbr_cells_1cm.toFixed(2)
  this.cells_per_cm2.innerText = test.data.nbr_cells_1cm2.toFixed(2)
  this.effectif_cells.innerText = test.data.selected_effectif
this.note.innerText = test.note
    var x = distribution(test.data.vect_cell_diam)
    this.chart.data.labels = x[1]
    this.chart.data.datasets[0].data = x[0];
    this.chart.update();
  
  
  }
  
  }
  
class ChildResult extends Results {
    constructor() {
        super()
        this.line_id = document.getElementById('line_id')
        this.production_id = document.getElementById('production_id')
        this.product_id = document.getElementById('product_id')
    }
    update(test) {
        super.update(test)
        this.line_id = test['line']
        this.production_id = test['production_idne']
        this.product_id = test['product']
    }
}



var result = new ChildResult()

    
class TableRow {
  constructor(row_data) {
    this.show_item = this.show_item.bind(this)
    this.delete_item = this.delete_item.bind(this)
    this.row = document.createElement("tr")


    this.production_name = document.createElement("td")
    this.production_name.innerText = row_data.production_id
    this.row.appendChild(this.production_name)

    this.product_name = document.createElement("td")
    this.product_name.innerText = row_data.product.product_name
    this.row.appendChild(this.product_name)

    this.line_name = document.createElement("td")
    this.line_name.innerText = row_data.line.line_name
    this.row.appendChild(this.line_name)
   
    this.region_name = document.createElement("td")
    this.region_name.innerText = row_data.region.region_name
    this.row.appendChild(this.region_name)
    
    this.user_name = document.createElement("td")
    this.user_name.innerText = row_data.owner.username
    this.row.appendChild(this.user_name)
   
    this.date = document.createElement("td")
    this.date.innerText = new Date(row_data.created_at).toDateString()+ ' ' + new Date(row_data.created_at).toLocaleTimeString() 
    this.row.appendChild(this.date)

    this.note = document.createElement("td")
    this.note.innerText = row_data.note 
    this.row.appendChild(this.note)
    
    this.options = document.createElement("td")
    
    var view = document.createElement('i')
    view.classList.add('fas','fa-eye')
    view.addEventListener('click',(e)=>{
      this.show_item(row_data)
    })
    var delete_row = document.createElement('i')
    delete_row.classList.add('fas','fa-trash','ml-4')
    delete_row.addEventListener('click',(e)=>{
      this.delete_item(row_data)
    })

    this.options.appendChild(view)
    this.options.appendChild(delete_row)
    this.row.appendChild(this.options)


   
  }
  get_element() {
    return this.row
  }

  show_item(item) {
    result.update(item); 
    result.show() 
  }
 async delete_item(item) {
   if(confirm('Are you sure you want to delete this test?'))
   {
    const csrftoken = document.querySelector("[name=csrfmiddlewaretoken]");
    var res = await $.ajax({
      type: "DELETE",
      url: "/testss/"+item.id,
      headers: {
          'X-CSRFToken': csrftoken.value
        }
        ,
        statusCode: {
          204: function(xhr) {
              $(document).Toasts('create', {
                          class: 'bg-success',
                          title: 'Test is deleted',
                          subtitle: '',
                          body: 'The test is successfully deleted',
                          autohide: true,
                          delay: 3500,
                        })                        
                      
                      
                      Refresh_table()
                      }
        },
     
      error : function(xhr) {
          $(document).Toasts('create', {
              class: 'bg-danger',
              title: 'Test is not deleted',
              subtitle: '',
              body: 'The test is not deleted',
              // autohide: true,
              // delay: 1500,
            })
      }
  });

   }
  }
}

class Table {
  constructor(list_tests) {
   
    this.update_page = this.update_page.bind(this)
    this.filter = this.filter.bind(this)
    this.per_page = 10
    this.pages = []
    this.list_tests = list_tests
    this.filtred_list = list_tests
    
    document.getElementById('paginator').innerHTML = ""

    for (let i = 1; i <= Math.ceil(this.list_tests.length / this.per_page); i++) {
      this.pages.push(i)
      var a = document.createElement('a')
      a.innerText = i
      a.classList.add('page-link')
      var li = document.createElement('li')
      li.classList.add('page-item')
      li.appendChild(a)
      li.addEventListener('click',(e)=>{
        this.update_page(i)
      })
      document.getElementById('paginator').appendChild(li)
    }
    document.getElementById('paginator').children[0]?.classList.add('active')
    this.current_page = 1
    let index_of_last_post = this.current_page * this.per_page
    if (index_of_last_post === 0) index_of_last_post = 1
    let index_of_first_post = index_of_last_post - this.per_page
    
    this.current_posts = this.list_tests.slice(index_of_first_post, index_of_last_post)

    document.getElementById('production_id_filter').addEventListener('change',(e)=>{
      this.filter()
    })
    document.getElementById('product_id_filter').addEventListener('change',(e)=>{
      this.filter()
    })
    document.getElementById('line_id_filter').addEventListener('change',(e)=>{
      this.filter()
    })
  }
  render() {
    document.getElementById('tablebody').innerHTML = ""
    this.current_posts.forEach(element => {
      var row = new TableRow(element)
      document.getElementById('tablebody').appendChild(row.get_element())
    });
  }
  update_page(page) {
    this.create_paginator(this.filtred_list)
    var paginator = document.getElementById('paginator')
    for (let child of paginator.children) {
      child.classList.remove('active')
    }
    document.getElementById('paginator').children[page-1]?.classList.add('active')

    this.current_page = page
    let index_of_last_post = this.current_page * this.per_page
    if (index_of_last_post === 0) index_of_last_post = 1
    let index_of_first_post = index_of_last_post - this.per_page
    this.current_posts = this.filtred_list.slice(index_of_first_post, index_of_last_post)
    this.render()
  }

  create_paginator(list) {
    document.getElementById('paginator').innerHTML = ""
    this.pages = []
    for (let i = 1; i <= Math.ceil(list.length / this.per_page); i++) {
      this.pages.push(i)
      var a = document.createElement('a')
      a.innerText = i
      a.classList.add('page-link')
      var li = document.createElement('li')
      li.classList.add('page-item')
      li.appendChild(a)
      li.addEventListener('click',(e)=>{
        this.update_page(i)
      })
      document.getElementById('paginator').appendChild(li)
    }
    document.getElementById('paginator').children[1]?.classList.add('active')
  }

  filter() {
    var production_id_filter = document.getElementById('production_id_filter')
    var product_id_filter = document.getElementById('product_id_filter')
    var line_id_filter = document.getElementById('line_id_filter')
    document.getElementById('paginator').innerHTML = ""
    var filtred_list = this.list_tests
    if(production_id_filter.value != '')
     filtred_list = this.list_tests.filter(test=> test.production_id.toLowerCase().includes(production_id_filter.value.toLowerCase()))
    
    if(product_id_filter.value != '')
     filtred_list = filtred_list.filter(test=> test.product.product_name.toLowerCase().includes(product_id_filter.value.toLowerCase()))
    
    if(line_id_filter.value != '')
     filtred_list = filtred_list.filter(test=> test.line.line_name.toLowerCase().includes(line_id_filter.value.toLowerCase()))
    
    
    if(production_id_filter.value == '' && product_id_filter.value == ''&& line_id_filter.value == '') {
    this.filtred_list = this.list_tests
    this.update_page(1)
    return
  }
    this.pages = []
    for (let i = 1; i <= Math.ceil(filtred_list.length / this.per_page); i++) {
      this.pages.push(i)
      var a = document.createElement('a')
      a.innerText = i
      a.classList.add('page-link')
      var li = document.createElement('li')
      li.classList.add('page-item')
      li.appendChild(a)
      li.addEventListener('click',(e)=>{
        this.update_page(i)
      })
      document.getElementById('paginator').appendChild(li)
    }
    document.getElementById('paginator').children[0]?.classList.add('active')

    this.current_page = 1
    let index_of_last_post = this.current_page * this.per_page
    if (index_of_last_post === 0) index_of_last_post = 1
    let index_of_first_post = index_of_last_post - this.per_page
    this.current_posts = filtred_list.slice(index_of_first_post, index_of_last_post)
    this.filtred_list = filtred_list
    // this.current_posts = filtred_list
    this.render()
    
  }
}

let tt = null

async function Refresh_table() {
  tt= null
  document.getElementById('loading').classList.remove('d-none')

  var x = await fetch('testss')
  
  if (x.status == 200) {
    const data = await x.json()
    tt = new Table(data)
    tt.render()
   
   document.getElementById('loading').classList.add('d-none')
  }
}



Refresh_table()




