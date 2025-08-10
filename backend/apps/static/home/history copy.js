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
  
    this.average_cell.innerText =  test.data.moy_diam + ' mm'
    this.max_cell.innerText = test.data.max_diam + ' mm'
    this.min_cell.innerText = test.data.min_diam + ' mm'
    this.deviation.innerText = test.data.ecartype
    this.coefficient_of_variation.innerText = test.data.coefficient_of_variation
  this.cells_per_cm.innerText = test.data.nbr_cells_1cm
  this.cells_per_cm2.innerText = test.data.nbr_cells_1cm2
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

$('#modal-waiting').modal('show')
setTimeout(() => {
    $('#modal-waiting').modal('hide')
}, 1300);
var tests = await getTests()
tests.forEach(element => {
  element['selected']=false
});
var result = new ChildResult()

    






$(function () {
    $("#jsGrid1").jsGrid({
        controller: {
            loadData: async function(filter) {
                // $('#modal-waiting').modal('show')
                // setTimeout(() => {
                //     $('#modal-waiting').modal('hide')
                // }, 500);

                var a = await $.ajax({
                    type: "GET",
                    url: "/testss/?production_id=" + filter.production_id + "&line__line_name=" + filter.line.line_name + "&product__product_name=" + filter.product.product_name + "&region__region_name=" + filter.region.region_name
                    // data: filter
                });
                selected_tests.clear()
                $('#modal-waiting').modal('hide')
                $('#modal-waiting').modal('hide')
                return a
            },
            deleteItem: async function (item) {
                const csrftoken = document.querySelector("[name=csrfmiddlewaretoken]");
                var x = await $.ajax({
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
                                      })                        }
                      },
                    //  success:function(response) { // when the request is done delete the previously placed products for new ones

                    //     $(document).Toasts('create', {
                    //         class: 'bg-success',
                    //         title: 'Test is deleted',
                    //         subtitle: '',
                    //         body: 'The test is successfully deleted',
                    //         // autohide: true,
                    //         // delay: 1500,
                    //       })
                        
                    // },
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
              
                return x 
                
            }
        },
        filtering: true,
        sorting:false,
        confirmDeleting: true,
        pageLoading: false,
        deleteConfirm: function(item) {
            
            return `Are you sure you want to delete this test?\nThis action is irreversible`
        },
        onItemDeleting: function(args) {
            // $(document).Toasts('create', {
            //     class: 'bg-info',
            //     title: 'Test saved',
            //     subtitle: '',
            //     body: 'The test is successfully deleted',
            //     // autohide: true,
            //     // delay: 1500,
            //   })
           
            // cancel deletion of the item with 'protected' field
            if(args.item.protected) {
                args.cancel = true;
            }
        },
        height: "400px",
        width: "100%",
        pageSize: 10,      
        paging: true,
        data: tests,
        editing:true,
        rowClick: function(args) {
        if(args.event.target.type=='checkbox') {
          
          args.item.selected = args.event.target.checked
          if(args.event.target.checked) {
            selected_tests.set(args.item.id,args.item)
          }
          else {
            selected_tests.delete(args.item.id)
          }
          

          return
        }
        result.update(args.item); 
        result.show() 
      },
        datatype: 'json',
          
        fields: [
            {name:"selected",type:"checkbox",editing:true,itemTemplate: function(value, item){
              var checkbox = document.createElement('input')
                checkbox.setAttribute('type','checkbox')

              if(value) {
                checkbox.checked = true
                
                
                return checkbox
              }
              
                
                return checkbox
              
            }},
            { name: "production_id", type: "text", width: 150, title: "production id" },
            { name: "line.line_name", type: "text", width: 150, title:"Line id" },
            { name: "product.product_name", type: "text", width: 150, title:"Product id"},
            { name: "region.region_name", type: "text", width: 150, title:"Region",},
            { name: "created_at", type: "text", width: 150, title:"Created at",filtering: false,itemTemplate: function(value, item) {return new Date(value).toDateString()+ ' ' + new Date(value).toLocaleTimeString() } },
            { name: "owner.username", type: "text", width: 150,title:"Operator",filtering: false},
            // { name: "data.max_diam", type: "number", width: 150,title:"Max cell size",filtering: false,  },
            // { name: "data.min_diam", type: "number", width: 150, title:"Min cell size",filtering: false, },
            { type: "control", editButton: false }
        ]
    });
});


