import { getLines,getProducts,getTests ,getUsers} from "./fetch_calls.js";

$('#perlinetime').daterangepicker({
  timePicker: true,
  timePickerIncrement: 30,
  locale: {
    format: 'MM/DD/YYYY hh:mm A'
  },
  startDate: moment().subtract(30, 'days'),
  endDate: moment(),
})
$('#perproducttime').daterangepicker({
  timePicker: true,
  timePickerIncrement: 30,
  locale: {
    format: 'MM/DD/YYYY hh:mm A'
  },
  startDate: moment().subtract(30, 'days'),
  endDate: moment(),
})
var lines = await getLines()

var products = await getProducts()
var tests = await getTests()
var users = await getUsers()

var testsChartCanvas = $('#testsChart').get(0).getContext('2d')
var productsChartCanvas = $('#productsChart').get(0).getContext('2d')
var linesChartCanvas = $('#linesChart').get(0).getContext('2d')
var usersChartCanvas = $('#usersChart').get(0).getContext('2d')
var lineStatisticsChartCanvas = $('#lineStatisticsChart').get(0).getContext('2d')
var productStatisticsChartCanvas = $('#productStatisticsChart').get(0).getContext('2d')
var testsdonutData        = {
  labels: [
      'Total tests',],
  datasets: [
    {
      data: [tests.length],
      backgroundColor : ['#f56954', '#00a65a', '#f39c12', '#00c0ef', '#3c8dbc', '#d2d6de'],
    }
  ]
}
var productsdonutData        = {
    labels: [
        'Total products',],
    datasets: [
      {
        data: [products.length],
        backgroundColor : [ '#00a65a', '#f39c12', '#00c0ef', '#3c8dbc', '#d2d6de'],
      }
    ]
  }
var linesdonutData        = {
    labels: [
        'Total lines',],
    datasets: [
      {
        data: [lines.length],
        backgroundColor : ['#f39c12', '#00c0ef', '#3c8dbc', '#d2d6de'],
      }
    ]
  }
var usersdonutData        = {
    labels: [
        'Total users',],
    datasets: [
      {
        data: [users.count],
        backgroundColor : [ '#00c0ef', '#3c8dbc', '#d2d6de'],
      }
    ]
  }



  function update_line_stat() {
    var line_labels= []
    var line_data = []
    line_labels.push("Total")
    var drp = $('#perlinetime').data('daterangepicker');
    var from = drp.startDate.format('YYYY-M-D HH:mm')
    var to = drp.endDate.format('YYYY-M-D HH:mm')
    var t = tests.filter(test=> new Date(test.created_at)>= new Date(from))

    var tt = t.filter(test=>new Date(test.created_at)<= new Date(to))
    line_data.push(tt.length)
    lines.forEach(element => {
      line_labels.push(element.line_name)
     
     
      line_data.push(tt.filter((test)=>test.line.id==element.id).length)
      
    });
    linestatisticssChart.data.datasets[0].data = line_data
    linestatisticssChart.data.labels = line_labels
    linestatisticssChart.update()
  }

  var line_labels= []
  var line_data = []
  line_labels.push("Total")
  var drp = $('#perlinetime').data('daterangepicker');
  var from = drp.startDate.format('YYYY-M-D HH:mm')
  var to = drp.endDate.format('YYYY-M-D HH:mm')
  var t = tests.filter(test=> new Date(test.created_at)>= new Date(from))

  var tt = t.filter(test=>new Date(test.created_at)<= new Date(to))
  line_data.push(tt.length)
  lines.forEach(element => {
    line_labels.push(element.line_name)
   
   
    line_data.push(tt.filter((test)=>test.line.id==element.id).length)
    
  });
 
  var linestatisticssdonutData        = {
    labels: line_labels,
    datasets: [
      {
        data: line_data,
        backgroundColor : ['#f56954', '#00a65a', '#f39c12', '#00c0ef', '#3c8dbc', '#d2d6de','#f56954', '#00a65a', '#f39c12', '#00c0ef', '#3c8dbc', '#d2d6de'],
        axis: 'y',
        barThickness:20,
        categoryPercentage:0.8
       
      }
    ]
  }

  function update_product_stat() {
    var product_labels = []
    var product_data = []
    product_labels.push("Total")
    var drp = $('#perproducttime').data('daterangepicker');
  var from = drp.startDate.format('YYYY-M-D HH:mm')
  var to = drp.endDate.format('YYYY-M-D HH:mm')
 
  var t = tests.filter(test=> new Date(test.created_at)>= new Date(from))

  var tt = t.filter(test=>new Date(test.created_at)<= new Date(to))
  
  product_data.push(tt.length)
  products.forEach(element => {
    product_labels.push(element.product_name)
   
   
    product_data.push(tt.filter((test)=>test.product.id==element.id).length)
    
  });
  productstatisticssChart.data.datasets[0].data = product_data
    productstatisticssChart.data.labels = product_labels
    productstatisticssChart.update()
  

  }

  var product_labels = []
  var product_data = []
  product_labels.push("Total")
  var drp = $('#perproducttime').data('daterangepicker');
  var from = drp.startDate.format('YYYY-M-D HH:mm')
  var to = drp.endDate.format('YYYY-M-D HH:mm')
  var t = tests.filter(test=> new Date(test.created_at)>= new Date(from))

  var tt = t.filter(test=>new Date(test.created_at)<= new Date(to))
  product_data.push(tt.length)

  
products.forEach(product=>{
  product_labels.push(product.product_name)
  product_data.push(tt.filter((test)=>test.product.id==product.id).length)
})

var productstatisticssdonutData        = {
  labels: product_labels,
  datasets: [
    {
      data: product_data,
      backgroundColor : ['#f56954', '#00a65a', '#f39c12', '#00c0ef', '#3c8dbc', '#d2d6de','#f56954', '#00a65a', '#f39c12', '#00c0ef', '#3c8dbc', '#d2d6de'],

      barThickness:20,
      categoryPercentage:0.8
     
    }
  ]
}



var donutOptions     = {
  maintainAspectRatio : false,
  responsive : true,
  cutoutPercentage:80,
  
  
    legend:{
        display:false,
    },
  
}
var barOptions     = {
  maintainAspectRatio : false,
  responsive : true,
  legend:{
    display:false,
},
}



  var plug = {
    id:"firstOne",
    afterDraw: function(chart, args, options) {
        
      var width = chart.chart.width,
          height = chart.chart.height,
          ctx = chart.chart.ctx;

          var fontSize = (height / 114).toFixed(2);
          ctx.font = 3 + "em sans-serif";
          ctx.textBaseline = "middle";
          
          var text = chart.data.datasets[0].data[0],
          textX = Math.round((width - ctx.measureText(text).width) / 2),
          textY = height / 2;
          
          ctx.fillText(text, textX, textY);
        //   ctx.save();
          ctx.restore();

    }
  }

  var testsChart = new Chart(testsChartCanvas, {
    type: 'doughnut',
    data: testsdonutData,
    options: donutOptions,
    plugins:[plug]
  
  })
  var productsChart = new Chart(productsChartCanvas, {
    type: 'doughnut',
    data: productsdonutData,
    options: donutOptions,
    plugins:[plug]
  
  })
  var linessChart = new Chart(linesChartCanvas, {
    type: 'doughnut',
    data: linesdonutData,
    options: donutOptions,
    plugins:[plug]
  
  })
  var usersChart = new Chart(usersChartCanvas, {
    type: 'doughnut',
    data: usersdonutData,
    options: donutOptions,
    plugins:[plug]
  
  })
  var linestatisticssChart = new Chart(lineStatisticsChartCanvas, {
    type: 'horizontalBar',
    data: linestatisticssdonutData,
    options: barOptions,
  
  
  })
  var productstatisticssChart = new Chart(productStatisticsChartCanvas, {
    type: 'bar',
    data: productstatisticssdonutData,
    options: barOptions,
  
  
  })

  document.getElementById('loading_total_tests').classList.add('d-none')
  document.getElementById('loading_total_products').classList.add('d-none')
  document.getElementById('loading_total_users').classList.add('d-none')
  document.getElementById('loading_total_lines').classList.add('d-none')
  document.getElementById('loadingstatisticslines').classList.add('d-none')
  document.getElementById('loadingproductslines').classList.add('d-none')
  // $('#reservation').daterangepicker()
      //Date range picker with time picker
       //Date range as a button
  
     

      $('#perlinetime').on('apply.daterangepicker', function(ev, picker) {
        //do something, like clearing an input
       update_line_stat()
      });
      $('#perproducttime').on('apply.daterangepicker', function(ev, picker) {
        //do something, like clearing an input
       update_product_stat()
      });