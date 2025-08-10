
import {populate_data_graph} from './save_form.js'
import {filterTests} from './fetch_calls.js'

$('.select2').select2()
$('.select2bs4').select2({
theme: 'bootstrap4'
})
populate_data_graph('graph2_line_select','graph2_product_select','graph2_region_select')


  //-------------
  //- LINE CHART -

  //--------------

const labels = ['','','','','','']
const data = {
  labels: labels,
  datasets: [{
    label: 'Average cell size (mm)',
    data: [0, 0, 0, 0, 0, 0, 0],
    fill: false,
    borderColor: 'rgb(75, 192, 192)',
    tension: 0.1
  },
  {
    label: 'Standard deviation',
    data: [0, 0, 0, 0, 0, 0, 0],
    fill: false,
    borderColor: 'rgb(255, 10,150 )',
    tension: 0.1
  }
]
};
const config = {
  type: 'line',
  data: data,
  options: {
    responsive:true,
    scales: {
     
      yAxes: [{
        ticks: {
            beginAtZero: true,
            max: 1
        }
    }]
  }
  }
};

  // var lineChartCanvas = $('#lineChart').get(0).getContext('2d')
  const myChart1 = new Chart(
    document.getElementById('lineChart2'),
    config
  );


  async function update_graph_1() {
    document.getElementById('loading2').classList.remove('d-none')
    var line = document.getElementById('graph2_line_select').value
    var product = document.getElementById('graph2_product_select').value
    var region = document.getElementById('graph2_region_select').value
    var x = await filterTests(line,product,region)
 
    if (x) {
      var moys = []
      var labelss = []
      var ecar = []
      x.forEach(element => {
        moys.push(element.data.moy_diam)
        ecar.push(element.data.ecartype)
        
        labelss.push('')
      });
      myChart1.data.datasets[0].data = moys
      myChart1.data.datasets[1].data = ecar
      myChart1.data.labels = labelss
      myChart1.update()
     }
     else {
      $(document).Toasts('create', {
        class: 'bg-danger',
        title: 'Chart not updated',
        subtitle: '',
        body: 'A problem happened while updating the chart\nPlease try again in few seconds',
        autohide: true,
        delay: 3500,
      })
     }
     document.getElementById('loading2').classList.add('d-none')
    }
  
  
  document.getElementById('graph2_button').onclick = update_graph_1


