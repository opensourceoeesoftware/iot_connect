
import {SaveForm} from './save_form.js'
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
                'rgba(153, 102, 255, 0.2)',
                'rgba(255, 159, 64, 0.2)',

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
                'rgba(255, 159, 64, 1)',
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

export class Results {
  constructor() {
    this.save_form = new SaveForm()
    this.show = this.show.bind(this)
    this.hide = this.hide.bind(this)
    this.send_save = this.send_save.bind(this)
    // this.container = document.getElementById('result')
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
    this.save_button = document.getElementById('save_test')
    this.save_button.onclick = this.send_save

    this.coefficient_of_variation = document.getElementById('coefficient_of_variation')
    this.cells_per_cm = document.getElementById('cells_per_cm')
    this.cells_per_cm2 = document.getElementById('cells_per_cm2')
    this.effectif_cells = document.getElementById('effectif_cells')
    // this.close_button = document.getElementById('result_close')
    // this.close_button.onclick=this.hide
  }

  send_save() {
this.save_form.update(this.test_results)
this.hide()
this.save_form.show()
    

}


show() {
    $('#modal-result').modal('show')
}
hide() {
    $('#modal-result').modal('hide')
}
update(test) {
  this.test_results = test
 
  this.image.src = '../../../media/cell.jpg?'+ new Date().getTime();
//   this.thickness.innerText = test.epaisseur
  this.average_cell.innerText =  test.moy_diam.toFixed(2) + ' mm'
  this.max_cell.innerText = test.max_diam.toFixed(2) + ' mm'
  this.min_cell.innerText = test.min_diam.toFixed(2) + ' mm'
  this.deviation.innerText = test.ecartype.toFixed(2)
  this.coefficient_of_variation.innerText = test.coefficient_of_variation.toFixed(2)
  this.cells_per_cm.innerText = test.nbr_cells_1cm.toFixed(2)
  this.cells_per_cm2.innerText = test.nbr_cells_1cm2.toFixed(2)
  this.effectif_cells.innerText = test.selected_effectif
  var x = distribution(test.vect_cell_diam)
  this.chart.data.labels = x[1]
  this.chart.data.datasets[0].data = x[0];
  this.chart.update();
//   save_form.update(test)

}

}
