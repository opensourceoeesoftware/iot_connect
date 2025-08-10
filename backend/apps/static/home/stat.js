
import {populate_data_graph} from './save_form.js'
import {filterTests,filterTestsWithDate} from './fetch_calls.js'

$('.select2').select2()
$('.select2bs4').select2({
theme: 'bootstrap4'
})
await populate_data_graph('graph1_line_select','graph1_product_select','graph1_region_select')
// $('#graph1_line_select').trigger('change.select2');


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
  borderColor : '#00a65a',
    tension: 0.1
  },
  {
    label: 'Min cell size (mm)',
    data: [0, 0, 0, 0, 0, 0, 0],
    fill: false,
    borderColor : '#f39c12',
    tension: 0.1
  },
  {
    label: 'Max cell size (mm)',
    data: [0, 0, 0, 0, 0, 0, 0],
    fill: false,
    borderColor :  '#f56954',
    tension: 0.1
  }
],

};
const  datavariation = {
  labels: labels,
  datasets: [{
    label: 'Coeficient of variation %',
    data: [0, 0, 0, 0, 0, 0, 0],
    fill: false,
  borderColor : '#3c8dbc',
    tension: 0.1
  }
],

};
const datacm2 = {
  labels: labels,
  datasets: [{
    label: 'cells per cm2',
    data: [0, 0, 0, 0, 0, 0, 0],
    fill: false,
  borderColor : '#00c0ef',
    tension: 0.1
  }
],

};
const configcm2 = {
  type: 'line',
  data: datacm2,
  options: {
    responsive:true,
    scales: {
      
    
      yAxes: [{
        ticks: {
            beginAtZero: true,
            
        }
    }]
  }
  }
};
const configvariation = {
  type: 'line',
  data: datavariation,
  options: {
    responsive:true,
    scales: {
      
    
      yAxes: [{
        ticks: {
            beginAtZero: true,
            
        }
    }]
  }
  }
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
            
        }
    }]
  }
  }
};

  // var lineChartCanvas = $('#lineChart').get(0).getContext('2d')
  const myChart1 = new Chart(
    document.getElementById('lineChart'),
    config
  );
  const myChartcm2 = new Chart(
    document.getElementById('lineChartcm2'),
    configcm2
  );
  const myChartvariation = new Chart(
    document.getElementById('lineChartvariation'),
    configvariation
  );


  async function update_graph_1() {
    document.getElementById('loading1').classList.remove('d-none')
    var line = document.getElementById('graph1_line_select').value
    var product = document.getElementById('graph1_product_select').value
    var region = document.getElementById('graph1_region_select').value

    var drp = $('#reservationtime').data('daterangepicker');
    var from = drp.startDate.format('YYYY-M-D HH:mm')
    var to = drp.endDate.format('YYYY-M-D HH:mm')

    var x = await filterTests(line,product,region)
    var t = x.filter(test=> new Date(test.created_at)>= new Date(from))

    var tt = t.filter(test=>new Date(test.created_at)<= new Date(to))

    if (x) {
      var moys = []
      var labelss = []
      var min = []
      var max = []
      var total_average = 0
      var total_min = 0
      var total_max = 0
      var cm2 = []
      var coef_var = []
      var std_var = []
      tt.forEach(element => {
        moys.push(element.data.moy_diam)
        min.push(element.data.min_diam)
        max.push(element.data.max_diam)
        
        labelss.push('')
        total_average = total_average + element.data.moy_diam
        total_min = total_min + element.data.min_diam
        total_max = total_max + element.data.max_diam

        cm2.push(element.data.nbr_cells_1cm2 || 0)
        coef_var.push(element.data.coefficient_of_variation)
        std_var.push(element.data.ecartype)
      });

    
      
      myChart1.data.datasets[0].data = moys
      myChart1.data.datasets[1].data = min
      myChart1.data.datasets[2].data = max
      myChart1.data.labels = labelss
      myChart1.config.options.scales.yAxes[0].ticks.beginAtZero = false

      

      // myChart1.config.options.scales.yAxes[0].ticks.min = min.sort()[0] 
      // myChart1.config.options.scales.yAxes[0].ticks.max = max.sort().slice(-1)
      myChart1.update()

      var averages = total_average / tt.length
      var mins = total_min / tt.length
      var maxs = total_max / tt.length
      totalaminChart.data.datasets[0].data[0]= parseFloat(mins).toFixed(2)
      totalaminChart.update()

      totalaverageChart.data.datasets[0].data[0]= parseFloat(averages).toFixed(2)
      totalaverageChart.update()

      totalamaxChart.data.datasets[0].data[0]= parseFloat(maxs).toFixed(2)
      totalamaxChart.update()
      myChartcm2.data.datasets[0].data = cm2
      myChartcm2.config.options.scales.yAxes[0].ticks.beginAtZero = false
      myChartcm2.data.labels = labelss
      myChartcm2.update()
      
      
      myChartvariation.data.datasets[0].data = coef_var
      // myChartvariation.data.datasets[1].data = std_var
      myChartvariation.data.labels = labelss
      myChartvariation.config.options.scales.yAxes[0].ticks.beginAtZero = false
      myChartvariation.update()
      
   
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
     document.getElementById('loading1').classList.add('d-none')

    }
  
  
  document.getElementById('graph1_button').onclick = update_graph_1
  document.getElementById('graph12_button').onclick = update_graph_1

  var donutOptions     = {
    maintainAspectRatio : false,
    responsive : true,
    cutoutPercentage:80,
    
    
      legend:{
          display:false,
      },
    
  }
  var mindonutData        = {
    labels: [
        'Total tests',],
    datasets: [
      {
        data: [1.0],
        backgroundColor : [ '#f39c12', '#3c8dbc', '#d2d6de'],
      }
    ]
  }
  var averagedonutData        = {
    labels: [
        'Total tests',],
    datasets: [
      {
        data: [1.0],
        backgroundColor : [ '#00a65a', '#f39c12', '#00c0ef', '#3c8dbc', '#d2d6de'],
      }
    ]
  }
  var maxdonutData        = {
    labels: [
        'Total tests',],
    datasets: [
      {
        data: [1.0],
        backgroundColor : ['#f56954', '#00a65a', '#f39c12', '#00c0ef', '#3c8dbc', '#d2d6de'],
      }
    ]
  }
  var Totalmin = $('#comp11').get(0).getContext('2d')
  var Totalaverage = $('#comp12').get(0).getContext('2d')
  var Totalmax = $('#comp13').get(0).getContext('2d')
  var plug = {
    id:"firstOne",
    afterDraw: function(chart, args, options) {
        
      var width = chart.chart.width,
          height = chart.chart.height,
          ctx = chart.chart.ctx;

          var fontSize = (height / 114).toFixed(2);
          ctx.font = 1 + "em sans-serif";
          ctx.textBaseline = "middle";
          
          var text = chart.data.datasets[0].data[0] + " mm",
          textX = Math.round((width - ctx.measureText(text).width) / 2),
          textY = height / 2;
          
          ctx.fillText(text, textX, textY);
        //   ctx.save();
          ctx.restore();

    }
  }
  var totalaminChart = new Chart(Totalmin, {
    type: 'doughnut',
    data: mindonutData,
    options: donutOptions,
    plugins:[plug]
  
  })
  var totalamaxChart = new Chart(Totalmax, {
    type: 'doughnut',
    data: maxdonutData,
    options: donutOptions,
    plugins:[plug]
  
  })
  var totalaverageChart = new Chart(Totalaverage, {
    type: 'doughnut',
    data: averagedonutData,
    options: donutOptions,
    plugins:[plug]
  
  })

  $('#reservationtime').daterangepicker({
    timePicker: true,
    timePickerIncrement: 30,
    locale: {
      format: 'MM/DD/YYYY hh:mm A'
    },
    startDate: moment().subtract(30, 'days'),
    endDate: moment(),
  })
  update_graph_1()